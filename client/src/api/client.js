// All calls to our own server go through this function.
export async function apiRequest(path, options) {
  let response;
  try {
    response = await fetch(`/api${path}`, options);
  } catch {
    throw new Error('Cannot reach the server');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw new Error(data?.error || 'The server is not responding');
  }
  return data;
}

// Sends the CV and returns { text }.
export function extractResumeText(file) {
  const form = new FormData();
  form.append('resume', file);
  return apiRequest('/resumes/text', { method: 'POST', body: form });
}

// Sends the CV text to the AI and returns { analysis }.
export function analyzeResume(text) {
  return apiRequest('/analyses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
}
