import { useEffect, useState } from 'react';
import {
  InterviewVisual,
  ScoreVisual,
  ImprovementVisual,
  FundingVisual,
  BusinessCaseVisual,
  UnderwriterVisual,
} from './FeatureTour.jsx';

const STEPS = [
  {
    kind: 'intro',
    title: 'How this works, in six steps',
    body: "One conversation gets you from a plain-English description to a lender-ready application. This is a quick look at the whole path, takes about a minute.",
  },
  {
    kicker: 'Step 1',
    title: 'Describe your business, once',
    body: "Type a few sentences about your business in plain English. The adaptive interview fills in whatever you didn't already cover in a short back-and-forth, nothing like a form with forty fields.",
    Visual: InterviewVisual,
  },
  {
    kicker: 'Step 2',
    title: 'Get your readiness score and matches',
    body: 'Once the interview is done, your funding readiness is scored on five factors, and a live web search finds CDFI, city, county, grant, and nonprofit programs matched to your specific situation instead of pulling from a fixed list.',
    Visual: ScoreVisual,
  },
  {
    kicker: 'Step 3',
    title: 'Strengthen your file before you apply',
    body: 'Every improvement lever comes with its actual projected point impact, the scoring engine re-run with that one change applied, so you know which ones are worth the effort.',
    Visual: ImprovementVisual,
  },
  {
    kicker: 'Step 4',
    title: "Cover the gap if one program isn't enough",
    body: 'When no single match covers your full ask, the funding plan lays out a capital stack: which programs, how much from each, and the order to pursue them in.',
    Visual: FundingVisual,
  },
  {
    kicker: 'Step 5',
    title: 'Write your funding story',
    body: "A first-person narrative is drafted from your interview, in your voice. Nothing is invented: every extrapolation stays a correctable assumption until you confirm it.",
    Visual: BusinessCaseVisual,
  },
  {
    kicker: 'Step 6',
    title: 'Practice with the actual reviewer',
    body: "Before you submit, hold a practice review as that specific program's reviewer, grounded in your file's real cautions. You walk away with answers you've already thought through.",
    Visual: UnderwriterVisual,
  },
  {
    kind: 'outro',
    title: "You're ready to start",
    body: 'Describe your business below to begin. You can reopen this walkthrough anytime from the help button in the top bar.',
  },
];

export default function OnboardingTour({ open, onClose }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!open) return undefined;
    setStep(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const total = STEPS.length;
  const isFirst = step === 0;
  const isLast = step === total - 1;
  const current = STEPS[step];
  const Visual = current.Visual;

  return (
    <div className="onboarding-overlay" onClick={onClose}>
      <div
        className="onboarding-modal"
        role="dialog"
        aria-modal="true"
        aria-label="How Microfinance Matchmaker works"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="onboarding-close" onClick={onClose} aria-label="Close walkthrough">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <div className="onboarding-body-area">
          {Visual && (
            <div className="onboarding-visual" aria-hidden="true">
              <Visual />
            </div>
          )}
          {current.kicker && <div className="onboarding-kicker">{current.kicker}</div>}
          <h2 className="onboarding-title">{current.title}</h2>
          <p className="onboarding-copy">{current.body}</p>
        </div>

        <div className="onboarding-dots" role="tablist" aria-label="Walkthrough progress">
          {STEPS.map((_, i) => (
            <button
              type="button"
              role="tab"
              aria-selected={i === step}
              key={i}
              className={`onboarding-dot${i === step ? ' onboarding-dot-active' : ''}`}
              onClick={() => setStep(i)}
              aria-label={`Go to step ${i + 1} of ${total}`}
            />
          ))}
        </div>

        <div className="onboarding-nav">
          {isFirst ? (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
              Skip
            </button>
          ) : (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStep((s) => s - 1)}>
              Back
            </button>
          )}
          {isLast ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
              Let's go
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setStep((s) => s + 1)}>
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
