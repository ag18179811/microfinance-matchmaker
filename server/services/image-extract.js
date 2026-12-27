// Reads text out of an uploaded photo (a bank statement, a license, a
// handwritten note) the same way the PDF path already does for PDFs.
// Without this, an attached image was stored but never actually read: the
// interview only pulls from conversation_attachments.extracted_text, which
// stayed null for every image. Uses a vision-capable model rather than a
// dedicated OCR service since OpenAI is already an integrated provider.

import { callOpenAIResponses, findMessageText } from './openai-client.js';

const MODEL = 'gpt-4.1-mini';

const PROMPT =
  'Transcribe every piece of readable text in this image exactly as it appears: numbers, dates, names, ' +
  'labels, everything. If it is a document (statement, license, invoice, letter), preserve its structure as ' +
  'plain text line by line. If the image contains no readable text at all (e.g. it is just a photo of a ' +
  'storefront or product with no visible text), respond with exactly: NO_TEXT_FOUND';

// Returns extracted text, or null if there was no readable text or the
// call failed. Callers treat this as an enhancement, never a hard
// dependency, same discipline as every other AI call in this app.
export async function extractTextFromImage({ buffer, mimeType }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const base64 = buffer.toString('base64');
  const result = await callOpenAIResponses({
    apiKey,
    body: {
      model: MODEL,
      input: [
        {
          role: 'user',
          content: [
            { type: 'input_text', text: PROMPT },
            { type: 'input_image', image_url: `data:${mimeType};base64,${base64}` },
          ],
        },
      ],
    },
  });

  if (!result.ok) {
    console.error(`[image-extract] call failed (${result.status ?? 'network error'}): ${result.error}`);
    return null;
  }

  const { text } = findMessageText(result.data?.output);
  const trimmed = text?.trim();
  if (!trimmed || trimmed === 'NO_TEXT_FOUND') return null;
  return trimmed.slice(0, 20000);
}
