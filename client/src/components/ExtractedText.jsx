// Shows what we read from the CV, so the visitor can spot a bad read.
export default function ExtractedText({ fileName, text, onReset }) {
  const wordCount = text.split(/\s+/).length;

  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="font-semibold break-words">{fileName}</p>
          <p role="status" className="mt-0.5 text-sm text-muted">
            We read {wordCount.toLocaleString('en')} words
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
        >
          Choose another file
        </button>
      </div>
      <h3 className="mt-6 text-sm font-semibold">Text from your CV</h3>
      <div
        tabIndex={0}
        role="region"
        aria-label="Text from your CV"
        dir="auto"
        className="mt-2 max-h-80 overflow-y-auto rounded-lg bg-mist p-4 text-sm leading-relaxed break-words whitespace-pre-wrap"
      >
        {text}
      </div>
    </div>
  );
}
