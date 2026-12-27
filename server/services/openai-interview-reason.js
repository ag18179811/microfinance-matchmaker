// Step 1 of an interview turn: genuine reasoning about this specific
// conversation, with the ability to search the web when that would actually
// help, a specific permit, certification, program, or competitor the user
// mentioned. Free-form output on purpose, no structured-output schema:
// OpenAI's docs note a higher failure/truncation rate when web_search is
// forced into a complex schema in the same call (same reasoning already
// applied in openai-lender-search.js). groq-interview.js is step 2, it
// takes this free-form analysis and turns it into the structured turn
// (next question, updated fields, notes, reasoningSteps for the UI).
//
// The model decides whether search is actually warranted; it is never
// forced. Never used for eligibility or scoring, matching-engine.js stays
// the only source of truth for those, same as everywhere else in this app.

import { callOpenAIResponses, findMessageText, collectCitedUrls } from './openai-client.js';
import { languageName } from './language.js';

const MODEL = 'gpt-4.1-mini';

const SYSTEM_PROMPT =
  'You are an experienced small-business loan underwriter conducting a funding-readiness interview. Read the ' +
  'full conversation so far and think through it like a real analyst would: what has this specific business ' +
  'told you, what does it suggest about their readiness, what is still unclear or missing, and whether there is ' +
  'anything left that would genuinely change the readiness score, the matches, or the owner\'s story. A real ' +
  'underwriter stops asking once they have enough to make a credible call, they do not keep digging just to be ' +
  'thorough, and they do not return to a topic already touched for more granularity, a permit question already ' +
  'asked does not get a timeline follow-up later, a stated use of funds does not get re-litigated into a ' +
  'dollar-by-dollar breakdown. A rough answer once given is enough; move on or recommend ending. If the owner\'s ' +
  'last message signals they have nothing more to add (for example "that\'s ' +
  'everything", "nothing else", "that covers it", or similar), or if the profile already gathered is enough for ' +
  'a careful underwriter to assess this business, say so plainly in your analysis and recommend ending the ' +
  'interview here, do not manufacture one more question just to fill the turn. Otherwise, identify exactly ONE ' +
  'thing that would be genuinely most valuable to ask next: whatever a careful ' +
  'underwriter would actually want to know about THIS business given what has been said so far, phrased the way ' +
  'a person would actually ask it out loud. Never bundle several asks into one (no "tell me about X, Y, and Z" ' +
  'or numbered sub-questions), and never ask the owner to produce a structured deliverable, a month-by-month ' +
  'projection, a table, a multi-part breakdown. A busy owner should be able to answer in one or two spoken ' +
  'sentences; if you genuinely need several related facts, that is several separate future turns, not one ' +
  'turn carrying all of them. Whenever the user names ' +
  'something specific and real-world checkable, a named program, a permit or license type, a certification, a ' +
  'competitor, a regulation, an industry term you are not fully certain about, actually use web search to look ' +
  'it up rather than reasoning from memory alone; a real underwriter would verify this kind of thing, not ' +
  'assume it. Err toward searching when there is a concrete, named thing to check. Only skip it when the user ' +
  'has already fully explained the detail themselves and there is nothing left to verify. Write your analysis ' +
  'out as plain prose reasoning rather than a filled-in form: what you now understand, what stood out, and either that the ' +
  'interview should end now and why, or what you want to ask next and why. This is read by a second step that ' +
  'turns it into a structured question (or a completion), so be concrete and specific rather than vague.';

function buildUserContent(currentFields, currentNotes, stuckField, language) {
  const parts = [
    `Current known profile (JSON): ${JSON.stringify(currentFields)}`,
    `Specific facts already gathered (JSON): ${JSON.stringify(currentNotes || [])}`,
  ];
  if (language && language !== 'en') {
    parts.push(`The applicant is communicating in ${languageName(language)}; the question they'll be asked next will be delivered in ${languageName(language)}.`);
  }
  if (stuckField) {
    parts.push(
      `Note: the last two questions both targeted "${stuckField}" and it's still unresolved, do not reason ` +
        'toward asking about it again; move to a genuinely different topic.'
    );
  }
  return parts.join('\n\n');
}

// Returns { ok: true, analysisText, citedUrls } on success, or
// { ok: false } when no key is configured or the call fails, callers
// should treat this as an enhancement, not a hard dependency: proceed to
// step 2 with the raw history instead of blocking the turn on this.
export async function reasonAboutTurn({ history, currentFields, currentNotes, stuckField, language = 'en' }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return { ok: false };

  const result = await callOpenAIResponses({
    apiKey,
    body: {
      model: MODEL,
      input: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history.map((m) => ({ role: m.role, content: m.content })),
        { role: 'user', content: buildUserContent(currentFields, currentNotes, stuckField, language) },
      ],
      tools: [{ type: 'web_search' }],
    },
  });

  if (!result.ok) {
    console.error(`[openai-interview-reason] call failed (${result.status ?? 'network error'}): ${result.error}`);
    return { ok: false };
  }

  const { text, annotations } = findMessageText(result.data.output);
  if (!text) return { ok: false };

  return { ok: true, analysisText: text, citedUrls: collectCitedUrls(annotations) };
}
