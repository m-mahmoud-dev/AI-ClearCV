import { useState } from 'react';
import { extractResumeText } from '../api/client.js';
import { validateFile } from '../utils/validateFile.js';
import ExtractedText from './ExtractedText.jsx';
import FileDropzone from './FileDropzone.jsx';
import ResumeAnalysis from './ResumeAnalysis.jsx';
import ResumeReport from './report/ResumeReport.jsx';

// Goes through the steps: choose a file, check the text, analyze, read the report.
export default function UploadSection() {
  const [fileName, setFileName] = useState('');
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');
  const [isReading, setIsReading] = useState(false);

  async function handleFile(file) {
    const problem = validateFile(file);
    setError(problem);
    if (problem) return;

    setFileName(file.name);
    setIsReading(true);
    try {
      const result = await extractResumeText(file);
      setText(result.text);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsReading(false);
    }
  }

  function handleReset() {
    setText('');
    setAnalysis(null);
  }

  if (analysis) {
    return (
      <section id="upload" className="scroll-mt-16 bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <ResumeReport fileName={fileName} analysis={analysis} onReset={handleReset} />
        </div>
      </section>
    );
  }

  return (
    <section id="upload" className="scroll-mt-16 bg-mist">
      <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">Check your CV</h2>

        <div className="mt-8">
          {isReading ? (
            <p
              role="status"
              className="rounded-2xl border border-line bg-white px-6 py-14 text-center break-words"
            >
              Reading {fileName}...
            </p>
          ) : text ? (
            <>
              <ExtractedText fileName={fileName} text={text} onReset={handleReset} />
              <ResumeAnalysis text={text} onComplete={setAnalysis} />
            </>
          ) : (
            <FileDropzone onFile={handleFile} />
          )}
        </div>

        {error && (
          <p role="alert" className="mt-4 text-center font-medium text-red-700">
            {error}
          </p>
        )}

        <p className="mt-5 text-center text-sm leading-relaxed text-muted">
          When you press Analyze, the text of your CV is sent to DeepSeek, an AI service that
          processes data in China. We save the result, which can quote lines from your CV, but not your
          file.
        </p>
      </div>
    </section>
  );
}
