import { env } from '../config/env.js';
import { Analysis } from '../models/Analysis.js';

// Saves a result. A database problem must not cost the visitor their analysis,
// so this logs the problem instead of throwing an error.
export async function saveAnalysis(analysis) {
  try {
    await Analysis.create({ ...analysis, aiModel: env.deepseekModel });
  } catch (error) {
    // The full error can contain CV text, so log its name only.
    console.error(`Could not save the analysis (${error.name})`);
  }
}
