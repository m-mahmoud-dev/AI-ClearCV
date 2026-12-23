import { useEffect, useRef, useState } from 'react';
import { analyzeResume } from '../api/client.js';

// The "Analyze my CV" button, with its loading message and errors.
// Calls onComplete with the finished analysis.
export default function ResumeAnalysis({ text, onComplete }) {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If the visitor picks another file while waiting, ignore the late answer.
  const isShown = useRef(true);
  useEffect(() => {
    isShown.current = true;
    return () => {
      isShown.current = false;
    };
  }, []);

  async function handleAnalyze() {
    setError('');
    setIsLoading(true);
    try {
      const result = await analyzeResume(text);
      if (isShown.current) onComplete(result.analysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mt-6 text-center">
      <button
        type="button"
        onClick={handleAnalyze}
        disabled={isLoading}
        className="cursor-pointer rounded-lg bg-brand px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60"
      >
        {isLoading ? 'Analyzing...' : 'Analyze my CV'}
      </button>
      <p role="status" className="mt-3 text-sm text-muted">
        {isLoading && 'The AI is reading your CV. This can take up to two minutes.'}
      </p>
      {error && (
        <p role="alert" className="mt-2 font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
