import { useMemo, useState } from 'react';
import CASE_STUDIES from '../caseStudies.js';

export const SET_SIZE = 10;

function shuffledIndices(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function drawSet() {
  return shuffledIndices(CASE_STUDIES.length).slice(0, SET_SIZE);
}

export default function CaseStudy() {
  const [setIndices, setSetIndices] = useState(() => drawSet());
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  const cases = useMemo(() => setIndices.map((i) => CASE_STUDIES[i]), [setIndices]);
  const current = cases[step];
  const atEnd = step >= cases.length;

  function pick(choiceIndex) {
    if (picked !== null) return;
    setPicked(choiceIndex);
    if (choiceIndex === current.correct) setCorrectCount((n) => n + 1);
  }

  function next() {
    setPicked(null);
    setStep((s) => s + 1);
  }

  function newSet() {
    setSetIndices(drawSet());
    setStep(0);
    setPicked(null);
    setCorrectCount(0);
  }

  if (atEnd) {
    return (
      <div className="case-study-card">
        <div className="case-study-end">
          <p>
            That's this set, {correctCount} of {cases.length} matched the best answer. The pool has {CASE_STUDIES.length}{' '}
            case studies total, draw a new set any time for a different mix.
          </p>
          <div className="case-study-end-actions">
            <button type="button" className="btn btn-primary" onClick={newSet}>
              New set of cases
            </button>
            <a className="btn btn-secondary" href="/">
              Start your own interview
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="case-study-card">
      <div className="case-study-header">
        <span className="case-study-step">
          Case {step + 1} of {cases.length}
        </span>
        <span className="case-study-category">{current.category}</span>
      </div>
      <p className="case-study-scenario">{current.scenario}</p>
      <p className="case-study-question">{current.question}</p>

      <div className="case-study-choices">
        {current.choices.map((choice, i) => {
          let cls = 'case-study-choice-btn';
          if (picked !== null) {
            if (i === current.correct) cls += ' case-study-choice-best';
            else if (i === picked) cls += ' case-study-choice-picked';
          }
          return (
            <button type="button" key={choice} className={cls} onClick={() => pick(i)} disabled={picked !== null}>
              {choice}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <>
          <p className="case-study-explain">
            <strong>{picked === current.correct ? 'That matches the best answer.' : 'Best answer:'}</strong>{' '}
            {current.explain}
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={next}>
            {step + 1 < cases.length ? 'Next case' : 'See results'}
          </button>
        </>
      )}
    </div>
  );
}
