import { env } from '../config/env.js';
import { HttpError } from '../utils/HttpError.js';

const API_URL = 'https://api.deepseek.com/chat/completions';

export const unavailable = () =>
  new HttpError(503, 'The AI service is not available right now. Please try again in a few minutes');

// Sends one request and returns the parsed JSON answer, or null if the answer is unusable.
// Logs status codes only, never the CV.
export async function askDeepSeek({ system, user, signal }) {
  if (!env.deepseekApiKey) {
    console.error('DEEPSEEK_API_KEY is missing in server/.env');
    throw new HttpError(503, 'The AI analysis is not set up yet');
  }

  let response;
  let body;
  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.deepseekApiKey}`,
      },
      body: JSON.stringify({
        model: env.deepseekModel,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
        response_format: { type: 'json_object' },
        reasoning_effort: 'low', // a little thinking gives steadier scores
        max_tokens: 16_000,
      }),
      signal,
    });
    body = await response.json().catch((error) => {
      if (signal.aborted) throw error;
      return null;
    });
  } catch (error) {
    if (signal.aborted) {
      throw new HttpError(504, 'The analysis took too long. Please try again');
    }
    console.error(`Could not reach DeepSeek (${error.name})`);
    throw unavailable();
  }

  if (!response.ok) {
    // 401: wrong key. 402: no balance left. 429 and 5xx: busy.
    console.error(`DeepSeek answered with status ${response.status}`);
    throw unavailable();
  }

  try {
    return JSON.parse(body.choices[0].message.content);
  } catch {
    console.error(`DeepSeek sent no usable JSON (${body?.choices?.[0]?.finish_reason})`);
    return null;
  }
}
