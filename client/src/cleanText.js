// Defensive backstop for AI-generated fields documented as plain text (see
// server/services/language.js's STYLE_DIRECTIVE, which instructs the model
// never to use markdown or an em dash). Almost every generation already
// comes back clean, but a record cached before that instruction existed, or
// any future instruction-following slip, would otherwise show raw
// "**bold**" syntax or a stray em dash straight to the user. This strips
// both without touching ordinary prose, en dashes (number ranges like
// "$5,000–$10,000" are correct, not a slop signal), or hyphens.
export function stripMarkdown(text) {
  if (!text || typeof text !== 'string') return text;
  return text
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/__([^_\n]+)__/g, '$1')
    .replace(/\b_([^_\n]+)_\b/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[ \t]*[-*]\s+/gm, '')
    .replace(/\s*—\s*/g, (match, offset, full) => {
      const next = full.slice(offset + match.length, offset + match.length + 1);
      return /[A-Z]/.test(next) ? '. ' : ', ';
    });
}
