import { z } from 'zod';

const text = z.string().trim();
const textList = z.array(text).transform((items) => items.filter(Boolean));
const score = z.number().min(0).max(100).transform(Math.round);

// AI answers can have the wrong shape, so check them before using them.
export const analysisSchema = z.object({
  isResume: z.boolean(),
  score,
  summary: text,
  strengths: textList,
  weaknesses: textList,
  sections: z.array(z.object({ name: text, score, feedback: text })),
  missingSections: textList,
  recommendations: z.array(z.object({ title: text, detail: text })),
  rewrites: z.array(z.object({ section: text, original: text, improved: text, reason: text })),
});
