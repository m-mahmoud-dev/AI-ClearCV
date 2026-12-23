import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import JSZip from 'jszip';
import app from '../src/app.js';
import { cvLines, makeDocx, makePdf } from './files.js';

let server;
let url;

before(async () => {
  // Port 0 picks any free port.
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://127.0.0.1:${server.address().port}/api/resumes/text`;
});

after(() => server.close());

async function upload(buffer, name = 'cv.pdf', field = 'resume') {
  const form = new FormData();
  form.append(field, new Blob([buffer]), name);
  const response = await fetch(url, { method: 'POST', body: form });
  return { status: response.status, body: await response.json() };
}

async function expectError(buffer, status, message) {
  const result = await upload(buffer);
  assert.equal(result.status, status);
  assert.match(result.body.error, message);
}

test('reads a PDF', async () => {
  const { status, body } = await upload(makePdf());
  assert.equal(status, 200);
  for (const line of cvLines) assert.ok(body.text.includes(line), line);
});

test('reads a DOCX, with accents and Arabic', async () => {
  const lines = [...cvLines, 'Élodie Müller', 'مهندس برمجيات'];
  const { status, body } = await upload(await makeDocx({ lines }), 'cv.docx');
  assert.equal(status, 200);
  for (const line of lines) assert.ok(body.text.includes(line), line);
});

test('goes by the content, not the file name', async () => {
  assert.equal((await upload(makePdf(), 'cv.docx')).status, 200);
  await expectError(Buffer.from('just some text'), 415, /not a PDF or DOCX/);
});

test('refuses a ZIP that is not a DOCX', async () => {
  const zip = new JSZip().file('notes.txt', 'hello');
  await expectError(await zip.generateAsync({ type: 'nodebuffer' }), 415, /not a PDF or DOCX/);
});

test('refuses a file over 5 MB', () =>
  expectError(Buffer.alloc(5 * 1024 * 1024 + 1), 413, /larger than 5 MB/));

test('refuses damaged files', async () => {
  await expectError(Buffer.from('%PDF-1.4 broken'), 422, /could not read this PDF/);
  await expectError((await makeDocx()).subarray(0, 200), 422, /could not read this DOCX/);
});

test('refuses a PDF with a password', () =>
  expectError(makePdf({ locked: true }), 422, /has a password/));

test('refuses a PDF with too many pages', () =>
  expectError(makePdf({ pages: 21 }), 422, /more than 20 pages/));

test('explains when there is almost no text', () =>
  expectError(makePdf({ lines: ['Hi'] }), 422, /almost no text/));

test('refuses a document that is too long', async () =>
  expectError(await makeDocx({ lines: ['word '.repeat(7000)] }), 422, /too long/));

test('refuses a small DOCX that unpacks to a huge size', async () => {
  const bomb = await makeDocx({ extraFiles: { 'word/big.xml': Buffer.alloc(60 * 1024 * 1024) } });
  assert.ok(bomb.length < 1024 * 1024);
  await expectError(bomb, 422, /too large when unpacked/);
});

test('refuses a request without a file or with the wrong field', async () => {
  const empty = await fetch(url, { method: 'POST' });
  assert.equal(empty.status, 400);
  assert.equal((await upload(makePdf(), 'cv.pdf', 'other')).status, 400);
});
