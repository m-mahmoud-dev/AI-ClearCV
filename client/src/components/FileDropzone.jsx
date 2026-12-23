import { useState } from 'react';
import { ACCEPTED_TYPES } from '../utils/validateFile.js';

// Lets the visitor pick a file or drop one. Calls onFile with the chosen file.
export default function FileDropzone({ onFile }) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) onFile(file);
  }

  function handleChange(event) {
    const file = event.target.files[0];
    event.target.value = ''; // so the same file can be chosen again
    if (file) onFile(file);
  }

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`block cursor-pointer rounded-2xl border-2 border-dashed bg-white px-6 py-12 text-center transition-colors hover:border-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand ${
        isDragging ? 'border-brand' : 'border-line'
      }`}
    >
      <input type="file" accept={ACCEPTED_TYPES} onChange={handleChange} className="sr-only" />
      <span className="inline-block rounded-lg bg-brand px-6 py-3.5 font-semibold text-white">
        Choose a file
      </span>{' '}
      <span className="mt-4 block text-muted">or drop it here. PDF or DOCX, up to 5 MB.</span>
    </label>
  );
}
