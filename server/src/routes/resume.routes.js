import { Router } from 'express';
import { uploadResume } from '../middleware/uploadResume.js';
import { extractResumeText } from '../services/extractText.js';

const router = Router();

// POST /api/resumes/text
// Form field "resume": the PDF or DOCX file. Returns { text }.
router.post('/text', uploadResume, async (req, res) => {
  const text = await extractResumeText(req.file.buffer);
  res.json({ text });
});

export default router;
