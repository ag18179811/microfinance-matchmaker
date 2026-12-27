import { useEffect, useRef, useState } from 'react';
import { authedFetch } from '../api.js';
import { stripMarkdown } from '../cleanText.js';

// The Living Business Case: a first-person funding narrative drafted from
// the interview, refined only by conversation. No forms, no blank fields:
// the app always writes first, and the owner reacts.

const CONFIDENCE_META = {
  stated: { label: 'In your words', tone: 'ok' },
  inferred: { label: 'I filled this in, check it', tone: 'check' },
  thin: { label: 'Needs a bit from you', tone: 'thin' },
};

function CopyButton({ text, small }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={`bc-copy ${small ? 'bc-copy-sm' : ''}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          /* clipboard blocked: no-op */
        }
      }}
    >
      {done ? 'Copied' : 'Copy'}
    </button>
  );
}

function money(field, n) {
  if (n === null || n === undefined) return 'not set';
  return field === 'time_in_business_months' ? `${n} mo` : `$${Number(n).toLocaleString()}`;
}

export default function BusinessCase({ applicationId, onProfileSynced }) {
  const [state, setState] = useState('loading'); // loading | teaser | drafting | ready | error
  const [sections, setSections] = useState([]);
  const [assumptions, setAssumptions] = useState([]);
  const [history, setHistory] = useState([]);
  const [meta, setMeta] = useState({});
  const [note, setNote] = useState(null); // the AI's last conversational reply
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [syncChanges, setSyncChanges] = useState(null); // [{field,label,from,to}] | null
  const [syncing, setSyncing] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const inputRef = useRef(null);
  const startedRef = useRef(false);

  function applyCase(data) {
    setSections(data.sections || []);
    setAssumptions(data.assumptions || []);
    setHistory(data.history || []);
    setMeta(data.meta || {});
    setState('ready');
  }

  async function load() {
    setState('loading');
    setErrorMsg(null);
    try {
      const res = await authedFetch(`/api/business-case/${applicationId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load your funding story');
      if (data.exists === false) {
        setState('teaser');
        return;
      }
      applyCase(data);
    } catch (err) {
      setErrorMsg(err.message);
      setState('error');
    }
  }

  async function draft() {
    setState('drafting');
    setErrorMsg(null);
    try {
      const res = await authedFetch(`/api/business-case/${applicationId}/draft`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not draft your funding story');
      applyCase(data);
    } catch (err) {
      setErrorMsg(err.message);
      setState('teaser');
    }
  }

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applicationId]);

  function applyResult(data) {
    setSections(data.sections || []);
    setAssumptions(data.assumptions || []);
    setHistory(data.history || []);
    if (data.reply) setNote(data.reply);
  }

  async function send(text) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true);
    setNote(null);
    setErrorMsg(null);
    try {
      const res = await authedFetch(`/api/business-case/${applicationId}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'That update did not go through');
      applyResult(data);
      setInput('');
      checkProfileSync();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  // After an edit, see whether the story now implies numbers different from
  // the scored application. If so, offer to sync + re-run.
  async function checkProfileSync() {
    if (!onProfileSynced) return;
    try {
      const res = await authedFetch(`/api/business-case/${applicationId}/sync-check`, { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.changes?.length > 0) setSyncChanges(data.changes);
    } catch {
      /* non-critical */
    }
  }

  async function applySync() {
    if (!syncChanges || syncing) return;
    setSyncing(true);
    try {
      const apply = Object.fromEntries(syncChanges.map((c) => [c.field, c.to]));
      const res = await authedFetch(`/api/match/${applicationId}/recompute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apply }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Re-run failed');
      onProfileSynced?.(data);
      setSyncChanges(null);
      setNote('Updated your profile and re-ran your readiness. The numbers above reflect it now.');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSyncing(false);
    }
  }

  async function regenerate() {
    if (busy) return;
    if (!window.confirm('Rewrite your funding story from scratch, using your interview answers? Your edits since then will be lost.')) return;
    setBusy(true);
    setNote(null);
    try {
      const res = await authedFetch(`/api/business-case/${applicationId}/regenerate`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not rewrite it');
      applyResult(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  function useAssumption(text) {
    setInput(text.replace(/\?+$/, '') + ': ');
    inputRef.current?.focus();
  }

  const fullText = sections.map((s) => `${s.heading}\n${stripMarkdown(s.body)}`).join('\n\n');

  if (state === 'loading') {
    return (
      <div className="bc-card">
        <div className="bc-head">
          <h2 className="section-title" style={{ marginBottom: 0 }}>Your funding story</h2>
        </div>
        <div className="bc-loading">
          <span className="status-spinner" />
          <span>Loading…</span>
        </div>
      </div>
    );
  }

  if (state === 'teaser' || state === 'drafting') {
    return (
      <div className="bc-card">
        <div className="bc-head">
          <div>
            <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Your funding story</h2>
            <p className="bc-sub">
              A first-person funding narrative: who you are, what your business does, what you need and how you'll
              repay it. Drafted from your interview in your own voice. It's what feeds every lender application.
              You refine it by talking to it; it never invents a number.
            </p>
          </div>
        </div>
        {errorMsg && <p className="bc-error">{errorMsg}</p>}
        <button type="button" className="btn btn-primary" onClick={draft} disabled={state === 'drafting'}>
          {state === 'drafting' ? 'Drafting your story…' : 'Draft my funding story'}
        </button>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="bc-card">
        <div className="bc-head">
          <h2 className="section-title" style={{ marginBottom: 0 }}>Your funding story</h2>
        </div>
        <p className="bc-error">{errorMsg} <button type="button" className="btn btn-secondary btn-sm" onClick={load}>Try again</button></p>
      </div>
    );
  }

  return (
    <div className="bc-card">
      <div className="bc-head">
        <div>
          <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Your funding story</h2>
          <p className="bc-sub">
            A first draft in your words, written from your interview. Nothing here is a form, just tell me what's
            wrong or missing and I'll rewrite it. This is what feeds your lender applications.
          </p>
        </div>
        <CopyButton text={fullText} />
      </div>

      {meta.draftOk === false && (
        <p className="bc-error">
          The AI draft didn't generate ({meta.draftError || 'unknown error'}). You can still build the story by
          talking to it below.
        </p>
      )}

      {assumptions.length > 0 && (
        <div className="bc-assumptions">
          <p className="bc-assumptions-title">I guessed on a few things, set me straight:</p>
          <div className="bc-chip-row">
            {assumptions.map((a) => (
              <button type="button" key={a.id} className="bc-chip" onClick={() => useAssumption(a.text)}>
                {stripMarkdown(a.text)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bc-sections">
        {sections.map((s) => {
          const cm = CONFIDENCE_META[s.confidence] || CONFIDENCE_META.inferred;
          return (
            <div className={`bc-section bc-tone-${cm.tone}`} key={s.key}>
              <div className="bc-section-head">
                <h3>{stripMarkdown(s.heading)}</h3>
                <span className={`bc-badge bc-badge-${cm.tone}`}>{cm.label}</span>
              </div>
              <p className="bc-body">{stripMarkdown(s.body)}</p>
              <CopyButton text={stripMarkdown(s.body)} small />
            </div>
          );
        })}
      </div>

      {syncChanges && (
        <div className="bc-sync">
          <p className="bc-sync-title">Your story now says something different from your scored profile:</p>
          <ul>
            {syncChanges.map((c) => (
              <li key={c.field}>
                <span>{c.label}</span>: {money(c.field, c.from)} <span aria-hidden="true">→</span>{' '}
                <strong>{money(c.field, c.to)}</strong>
              </li>
            ))}
          </ul>
          <div className="bc-sync-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={applySync} disabled={syncing}>
              {syncing ? 'Re-running…' : 'Update my profile & re-run readiness'}
            </button>
            <button type="button" className="bc-linkbtn" onClick={() => setSyncChanges(null)} disabled={syncing}>
              Keep my current numbers
            </button>
          </div>
        </div>
      )}

      {note && <div className="bc-note" role="status">{note}</div>}
      {errorMsg && state === 'ready' && <div className="bc-error">{errorMsg}</div>}

      <form
        className="bc-compose"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <textarea
          ref={inputRef}
          rows="2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          placeholder={busy ? 'Rewriting…' : "e.g. \"the equipment is $12k not $8k\" or \"you missed that my landlord is giving me a second unit\""}
          disabled={busy}
        />
        <button type="submit" className="btn btn-primary" disabled={busy || !input.trim()}>
          {busy ? '…' : 'Update'}
        </button>
      </form>

      <div className="bc-foot">
        {history.length > 0 && (
          <button type="button" className="bc-linkbtn" onClick={() => setShowLog((v) => !v)}>
            {showLog ? 'Hide' : 'Show'} what's changed ({history.length})
          </button>
        )}
        <button type="button" className="bc-linkbtn" onClick={regenerate} disabled={busy}>
          Start the story over
        </button>
      </div>

      {showLog && (
        <ul className="bc-log">
          {[...history].reverse().map((h, i) => (
            <li key={i}>
              <span className="bc-log-when">{new Date(h.at).toLocaleString()}</span>
              {stripMarkdown(h.summary)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
