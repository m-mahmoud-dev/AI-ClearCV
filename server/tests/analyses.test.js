// These tests never call the real DeepSeek API. They replace fetch with a stand-in.
import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach, mock, test } from 'node:test';
import app from '../src/app.js';
import { env } from '../src/config/env.js';
import { Analysis } from '../src/models/Analysis.js';
import { analyzeResume } from '../src/services/analyzeResume.js';
import { cvLines } from './files.js';
import { sampleAnswer } from './sampleAnswer.js';

const cvText = cvLines.join('\n');
const realFetch = globalThis.fetch;
let server;
let url;
let calls;

// Each reply is an answer object, a raw string, or a status number. The last one repeats.
function fakeDeepSeek(...replies) {
  calls = [];
  globalThis.fetch = async (address, options) => {
    calls.push({ address, headers: options.headers, body: JSON.parse(options.body) });
    const reply = replies[Math.min(calls.length, replies.length) - 1];
    if (reply instanceof Error) throw reply;
    if (typeof reply === 'number') return new Response('{"error":{}}', { status: reply });
    const content = typeof reply === 'string' ? reply : JSON.stringify(reply);
    // DeepSeek sends empty lines while it is working.
    return new Response(`\n\n${JSON.stringify({ choices: [{ message: { content }, finish_reason: 'stop' }] })}`);
  };
}

const post = (body) =>
  realFetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

before(async () => {
  mock.method(console, 'error', () => {});
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://127.0.0.1:${server.address().port}/api/analyses`;
});
beforeEach(() => {
  env.deepseekApiKey = 'test-key';
});
afterEach(() => {
  globalThis.fetch = realFetch;
});
after(() => server.close());

test('saves the result without the CV text', async () => {
  const create = mock.method(Analysis, 'create', async () => {});
  fakeDeepSeek(sampleAnswer);
  assert.equal((await post({ text: cvText })).status, 200);
  create.mock.restore();

  assert.equal(create.mock.callCount(), 1);
  const saved = new Analysis(create.mock.calls[0].arguments[0]);
  await saved.validate();
  assert.equal(saved.score, sampleAnswer.score);
  assert.equal(saved.rewrites.length, 1);
  assert.equal(saved.aiModel, env.deepseekModel);
  assert.ok(!JSON.stringify(saved).includes(cvLines[0]));
});

// No database is connected in these tests, so this also covers a database that is down.
test('returns the analysis', async () => {
  fakeDeepSeek(sampleAnswer);
  const response = await post({ text: cvText });
  const { analysis } = await response.json();
  assert.equal(response.status, 200);
  assert.equal(analysis.score, sampleAnswer.score);
  assert.deepEqual(analysis.strengths, sampleAnswer.strengths);
  assert.equal(analysis.isResume, undefined);

  const [{ address, headers, body }] = calls;
  assert.equal(address, 'https://api.deepseek.com/chat/completions');
  assert.equal(headers.Authorization, 'Bearer test-key');
  assert.equal(body.model, env.deepseekModel);
  assert.ok(body.messages[1].content.includes(cvText));
});

test('drops rewrites of text that is not in the CV', async () => {
  const [real] = sampleAnswer.rewrites;
  fakeDeepSeek({ ...sampleAnswer, rewrites: [real, { ...real, original: 'Led a team of 90' }] });
  assert.deepEqual((await analyzeResume(cvText)).rewrites, [real]);
});

test('keeps rewrites when the PDF split a word or changed the punctuation', async () => {
  const rewrite = { ...sampleAnswer.rewrites[0], original: 'Led the "development" of an EU-funded office' };
  fakeDeepSeek({ ...sampleAnswer, rewrites: [rewrite, { ...rewrite, original: '...' }] });
  const text = `${cvText}\n\u2022 Led the \u201cdevelop-\nment\u201d of an EU-\nfunded o\ufb03ce`;
  assert.deepEqual((await analyzeResume(text)).rewrites, [rewrite]);
});

test('asks again after an empty or wrong answer', async () => {
  for (const bad of ['   ', { ...sampleAnswer, score: 400 }]) {
    fakeDeepSeek(bad, sampleAnswer);
    assert.equal((await analyzeResume(cvText)).score, sampleAnswer.score);
    assert.equal(calls.length, 2);
  }
});

test('stops after two bad answers', async () => {
  fakeDeepSeek('{"score":');
  await assert.rejects(analyzeResume(cvText), { status: 503 });
  assert.equal(calls.length, 2);
});

test('refuses text that is not a CV', async () => {
  fakeDeepSeek({ ...sampleAnswer, isResume: false });
  await assert.rejects(analyzeResume(cvText), { status: 422, message: /not look like a CV/ });
});

test('hides the cause when DeepSeek fails', async () => {
  for (const failure of [401, 402, 429, 500, new TypeError('secret detail')]) {
    fakeDeepSeek(failure);
    await assert.rejects(analyzeResume(cvText), { status: 503, message: /not available right now/ });
  }
});

test('explains a timeout', async () => {
  const timeout = mock.method(AbortSignal, 'timeout', () => AbortSignal.abort());
  fakeDeepSeek(new DOMException('', 'TimeoutError'));
  await assert.rejects(analyzeResume(cvText), { status: 504, message: /took too long/ });
  timeout.mock.restore();
});

test('says when the API key is missing', async () => {
  env.deepseekApiKey = '';
  fakeDeepSeek(sampleAnswer);
  const response = await post({ text: cvText });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /not set up yet/);
  assert.equal(calls.length, 0);
});

test('refuses missing, short or very long text without calling the AI', async () => {
  fakeDeepSeek(sampleAnswer);
  for (const text of [undefined, 42, 'short', 'a'.repeat(30_001)]) {
    assert.equal((await post({ text })).status, 400);
  }
  assert.equal(calls.length, 0);
});

test('accepts the longest allowed CV in a non-Latin script', async () => {
  fakeDeepSeek(sampleAnswer);
  assert.equal((await post({ text: '履'.repeat(30_000) })).status, 200);
});

// Keep this last: it uses up the limit.
test('limits how many analyses one visitor can start', async () => {
  fakeDeepSeek(sampleAnswer);
  let response;
  for (let i = 0; i < 10; i++) response = await post({ text: cvText });
  assert.equal(response.status, 429);
  assert.match((await response.json()).error, /limit of 10 analyses/);
});
