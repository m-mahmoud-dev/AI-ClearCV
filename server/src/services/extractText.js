import JSZip from 'jszip';
import mammoth from 'mammoth';
import { extractText as extractPdfText, getDocumentProxy } from 'unpdf';
import { HttpError } from '../utils/HttpError.js';

const MAX_PDF_PAGES = 20;
const MAX_ZIP_ENTRIES = 1000;
const MAX_UNZIPPED_SIZE = 50 * 1024 * 1024;
export const MIN_TEXT_LENGTH = 100;
export const MAX_TEXT_LENGTH = 30_000;

// Takes the uploaded file as a Buffer and returns its text.
export async function extractResumeText(buffer) {
  const text = tidyText(await readFile(buffer));

  if (text.length < MIN_TEXT_LENGTH) {
    throw new HttpError(
      422,
      'We found almost no text in this file. If it is a scan or a picture, upload a version with selectable text'
    );
  }
  if (text.length > MAX_TEXT_LENGTH) {
    throw new HttpError(422, 'This document is too long for a CV');
  }
  return text;
}

// A file name can lie, so look at the first bytes to find the real type.
function readFile(buffer) {
  if (buffer.subarray(0, 1024).includes('%PDF-')) return readPdf(buffer);
  if (buffer.subarray(0, 4).equals(Buffer.from('PK\x03\x04'))) return readDocx(buffer);
  throw new HttpError(415, 'This is not a PDF or DOCX file');
}

async function readPdf(buffer) {
  let pdf;
  try {
    pdf = await getDocumentProxy(new Uint8Array(buffer));
    if (pdf.numPages > MAX_PDF_PAGES) {
      throw new HttpError(422, `This PDF has more than ${MAX_PDF_PAGES} pages`);
    }
    const { text } = await extractPdfText(pdf);
    return text.join('\n\n');
  } catch (error) {
    if (error instanceof HttpError) throw error;
    if (error.name === 'PasswordException') {
      throw new HttpError(422, 'This PDF has a password. Remove it and try again');
    }
    throw new HttpError(422, 'We could not read this PDF. It may be damaged');
  } finally {
    await pdf?.loadingTask.destroy();
  }
}

async function readDocx(buffer) {
  try {
    await checkDocxContents(buffer);
    const { value } = await mammoth.extractRawText({ buffer });
    return value;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(422, 'We could not read this DOCX file. It may be damaged');
  }
}

// A DOCX is a ZIP file. A tiny ZIP can unpack to gigabytes, so measure it first.
async function checkDocxContents(buffer) {
  const zip = await JSZip.loadAsync(buffer);
  const entries = Object.values(zip.files);

  if (!entries.some((entry) => /^word\/document\d*\.xml$/.test(entry.name))) {
    throw new HttpError(415, 'This is not a PDF or DOCX file');
  }
  if (entries.length > MAX_ZIP_ENTRIES) {
    throw new HttpError(422, 'This DOCX file is too complex to read');
  }

  let totalSize = 0;
  for (const entry of entries) {
    await new Promise((resolve, reject) => {
      const stream = entry.nodeStream();
      stream.on('data', (chunk) => {
        totalSize += chunk.length;
        if (totalSize > MAX_UNZIPPED_SIZE) {
          stream.pause();
          reject(new HttpError(422, 'This DOCX file is too large when unpacked'));
        }
      });
      stream.on('error', reject);
      stream.on('end', resolve);
    });
  }
}

function tidyText(text) {
  return text
    .replace(/\0/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
