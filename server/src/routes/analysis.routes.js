import { Router } from 'express';
import { analysisLimit } from '../middleware/analysisLimit.js';
import { analyzeResume } from '../services/analyzeResume.js';
import { MAX_TEXT_LENGTH, MIN_TEXT_LENGTH } from '../services/extractText.js';
import { saveAnalysis } from '../services/saveAnalysis.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();

function checkText(req, res, next) {
  const text = req.body?.text;
  if (typeof text !== 'string' || text.trim().length < MIN_TEXT_LENGTH) {
    return next(new HttpError(400, 'There is not enough CV text to analyze'));
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return next(new HttpError(400, 'This document is too long for a CV'));
  }
  next();
}

// POST /api/analyses
// Body: { text }. Saves the result and returns { analysis }.
router.post('/', checkText, analysisLimit, async (req, res) => {
  const analysis = await analyzeResume(req.body.text.trim());
  await saveAnalysis(analysis);
  res.json({ analysis });
});

export default router;
