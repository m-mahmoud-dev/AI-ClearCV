import multer from 'multer';
import { HttpError } from '../utils/HttpError.js';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB. Keep in step with client/src/utils/validateFile.js

// memoryStorage keeps the CV in memory, so it is never written to disk.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: 1, fields: 0 },
}).single('resume');

export function uploadResume(req, res, next) {
  upload(req, res, (error) => {
    if (error?.code === 'LIMIT_FILE_SIZE') {
      return next(new HttpError(413, 'This file is larger than 5 MB'));
    }
    if (error) return next(new HttpError(400, 'The upload was not valid. Please try again'));
    if (!req.file) return next(new HttpError(400, 'Choose a PDF or DOCX file'));
    next();
  });
}
