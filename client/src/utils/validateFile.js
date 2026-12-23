const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB. Keep in step with server/src/middleware/uploadResume.js

export const ACCEPTED_TYPES = '.pdf,.docx';

// Returns a message when the file cannot be used, or an empty string when it can.
// This gives a quick answer. The server does its own checks as well.
export function validateFile(file) {
  if (/\.doc$/i.test(file.name)) {
    return 'This is an older Word file. Save it as DOCX or PDF and try again';
  }
  if (!/\.(pdf|docx)$/i.test(file.name)) return 'Choose a PDF or DOCX file';
  if (file.size === 0) return 'This file is empty';
  if (file.size > MAX_FILE_SIZE) return 'This file is larger than 5 MB';
  return '';
}
