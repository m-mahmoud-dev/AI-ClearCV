import { useEffect, useState } from 'react';

// Copies the text and says so for two seconds. "description" tells screen readers what is copied.
export default function CopyButton({ text, label = 'Copy', description }) {
  const [status, setStatus] = useState('idle'); // idle, copied or failed

  useEffect(() => {
    if (status !== 'copied') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      // Browsers can block copying, for example on pages without https.
      setStatus('failed');
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={description ? `${label}: ${description}` : undefined}
        className="cursor-pointer rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-brand transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {label}
      </button>
      <span role="status" className="text-sm text-muted">
        {status === 'copied' && 'Copied'}
        {status === 'failed' && 'Could not copy. Select the text instead'}
      </span>
    </span>
  );
}
