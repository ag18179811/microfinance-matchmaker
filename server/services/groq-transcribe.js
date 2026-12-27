// Voice input: lets an owner speak an answer instead of typing it. Groq's
// Whisper-compatible endpoint, same provider already used for the interview
// itself, so no new API key to configure. Stateless, no eligibility or
// scoring implication, the transcribed text just becomes a normal typed
// reply once it comes back.

const GROQ_TRANSCRIBE_URL = 'https://api.groq.com/openai/v1/audio/transcriptions';
const MODEL = 'whisper-large-v3-turbo';
const REQUEST_TIMEOUT_MS = 30_000;

// Returns { ok: true, text } or { ok: false, error }. Never throws.
export async function transcribeAudio({ apiKey, buffer, filename, mimeType }) {
  if (!apiKey) return { ok: false, error: 'not configured' };
  try {
    const form = new FormData();
    form.append('file', new Blob([buffer], { type: mimeType || 'audio/webm' }), filename || 'audio.webm');
    form.append('model', MODEL);
    form.append('response_format', 'json');

    const response = await fetch(GROQ_TRANSCRIBE_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}` },
      body: form,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return { ok: false, error: errorText.slice(0, 200) };
    }
    const data = await response.json();
    const text = (data.text || '').trim();
    return text ? { ok: true, text } : { ok: false, error: 'empty transcription' };
  } catch (err) {
    return { ok: false, error: err.name === 'TimeoutError' ? 'request timed out' : err.message };
  }
}
