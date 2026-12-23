import { HttpError } from '../utils/HttpError.js';
import { buildUserPrompt, systemPrompt } from './analysisPrompt.js';
import { analysisSchema } from './analysisSchema.js';
import { askDeepSeek, unavailable } from './deepseek.js';

const MAX_ATTEMPTS = 2;
const TIMEOUT_MS = 120_000; // for all attempts together

export async function analyzeResume(resumeText) {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  const user = buildUserPrompt(resumeText);

  // DeepSeek can sometimes send an empty or incomplete answer, so ask once more.
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const answer = await askDeepSeek({ system: systemPrompt, user, signal });
    const { success, data } = analysisSchema.safeParse(answer);
    if (success) return finishAnalysis(data, resumeText);
    console.error(`Analysis attempt ${attempt} had an unexpected format`);
  }
  throw unavailable();
}

function finishAnalysis({ isResume, ...analysis }, resumeText) {
  if (!isResume) throw new HttpError(422, 'This does not look like a CV');

  // Drop rewrites of sentences that are not really in the CV.
  const source = simplify(resumeText);
  const rewrites = analysis.rewrites.filter(
    ({ original, improved }) =>
      simplify(original) && improved && source.includes(simplify(original))
  );
  return { ...analysis, rewrites };
}

// Keep letters and numbers only. PDFs split words over two lines and change quote marks,
// so spaces and punctuation cannot be compared.
function simplify(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}
