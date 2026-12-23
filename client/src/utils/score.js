// A section below this score is highlighted as needing work.
const GOOD_SCORE = 70;

export const isWeak = (score) => score < GOOD_SCORE;

// Keep in step with the score guide in server/src/services/analysisPrompt.js
export function describeScore(score) {
  if (score >= 90) return 'Ready to send';
  if (score >= GOOD_SCORE) return 'Good, with small fixes to make';
  if (score >= 50) return 'Needs clear improvements';
  return 'Needs major work';
}
