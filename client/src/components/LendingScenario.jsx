import { useState } from 'react';

// A short branching decision scenario, following one small-business owner
// through a single funding decision. Every choice advances the story, there
// is no dead end and no "wrong answer" screen, the point is to practice the
// judgment a lender's file actually depends on, not to score a quiz.

const START = 'ask-amount';

const NODES = {
  'ask-amount': {
    narration:
      "Mia's walk-in cooler died last month, right as her lease renewal raised rent. She's run her bakery for " +
      'three years and has quotes for a replacement cooler and a new oven: $19,400 all in. She\'s about to start ' +
      'a loan application.',
    prompt: 'How much should she ask for?',
    choices: [
      {
        label: 'Ask for exactly $19,400, the quoted cost',
        feedback:
          "Good instinct. A specific number tied to real quotes is exactly what a reviewer wants to see, it " +
          "tells them she's already done the work of pricing this out.",
        next: 'use-of-funds',
      },
      {
        label: 'Round up to $30,000, just in case something else breaks',
        feedback:
          "The extra $10,600 doesn't disappear, it just becomes a question. A few weeks later, an underwriter " +
          'asks what the rest of the money is actually for.',
        next: 'explain-cushion',
      },
    ],
  },
  'explain-cushion': {
    narration: 'The loan officer calls: "Walk me through the $30,000, the quotes only add up to about $19,400."',
    prompt: 'What does Mia say?',
    choices: [
      {
        label: '"Just a cushion, in case something else breaks"',
        feedback:
          "That answer alone won't move the file forward. A cushion with no specific use isn't something a " +
          'reviewer can underwrite, it reads as not having a plan for the money.',
        next: 'use-of-funds',
      },
      {
        label: '"Fair, let\'s resize it to $19,400"',
        feedback:
          'Cutting the ask back to what she can actually justify gets the file moving again, though it cost ' +
          'her a week of back and forth she could have skipped.',
        next: 'use-of-funds',
      },
    ],
  },
  'use-of-funds': {
    narration: 'Next question on the application: "What will the funds be used for?"',
    prompt: 'How does she answer?',
    choices: [
      {
        label: '"Working capital and equipment"',
        feedback:
          'Technically true, but vague enough that a reviewer has to guess what it actually buys. Vague ' +
          "answers usually bring a follow-up question rather than a decline, but they do slow things down.",
        next: 'program-choice',
      },
      {
        label: '"A commercial walk-in cooler ($11,200) and a convection oven ($8,200), replacing equipment that failed"',
        feedback:
          'This is the level of detail that lets a reviewer move forward without a follow-up call. The number ' +
          'and the reason are both right there.',
        next: 'program-choice',
      },
    ],
  },
  'program-choice': {
    narration:
      "Mia finds two options: an ad promising \"guaranteed approval in 24 hours, no credit check\" from a " +
      "lender she's never heard of, and a local CDFI her city's small business office mentioned.",
    prompt: 'Which does she pursue first?',
    choices: [
      {
        label: "The guaranteed-approval online lender, it's faster",
        feedback:
          'Every legitimate lender underwrites something. One that guarantees approval regardless of financials ' +
          'is pricing the risk in somewhere else, usually the rate.',
        next: 'predatory-path',
      },
      {
        label: "The CDFI her city's small business office mentioned",
        feedback:
          'CDFIs exist specifically to underwrite businesses like hers with more flexibility than a bank, and a ' +
          'local one is often also a source of free advice beyond this one loan.',
        next: 'cdfi-intro',
      },
    ],
  },
  'predatory-path': {
    narration:
      'The online lender approves her in an hour for $19,400 at what they call a "1.35 factor rate," with daily ' +
      "automatic withdrawals from her business account. She's relieved, until she does the math on what 1.35 " +
      'actually costs.',
    prompt: 'What does Mia do?',
    choices: [
      {
        label: 'Sign it, the approval was fast and she needs the equipment now',
        feedback:
          'A 1.35 factor rate on a short repayment term often works out to an effective APR well into triple ' +
          'digits, and daily withdrawals hit cash flow hardest during a slow week, exactly when she can least ' +
          'afford it.',
        next: 'predatory-recovery',
      },
      {
        label: 'Ask what the factor rate actually works out to as an APR, before signing',
        feedback:
          'Good instinct, this is the exact question a factor rate is built to make hard to ask. Converting it ' +
          'reveals an effective rate far above anything a CDFI or SBA program would charge.',
        next: 'predatory-recovery',
      },
    ],
  },
  'predatory-recovery': {
    narration:
      "Either way, Mia decides this isn't the loan she wants. She remembers hearing that a free SBDC advisor " +
      'will review any financing offer before she commits to it.',
    prompt: 'What does she do next?',
    choices: [
      {
        label: 'Call the free SBDC advisor before signing anything further',
        feedback:
          'A free advisor reviewing the offer line by line catches exactly this kind of structure before it\u2019s ' +
          'final, this is what that free help exists for.',
        next: 'cdfi-intro',
      },
      {
        label: 'Go back to the CDFI her city mentioned',
        feedback:
          'Reopening the CDFI lead costs her a bit of time compared to the one-hour online approval, but it\u2019s ' +
          'the path actually built for her situation.',
        next: 'cdfi-intro',
      },
    ],
  },
  'cdfi-intro': {
    narration: 'The CDFI loan officer asks for her last two years of financials and walks through the application with her directly on a call.',
    prompt: 'The call turns to her cash flow. What does the officer actually want to know?',
    choices: [
      {
        label: 'Whether her monthly income can cover the new payment on top of any existing debt',
        feedback:
          'This is debt service coverage ratio, DSCR, in plain language: can her actual cash flow absorb this ' +
          'payment, not just her revenue on paper.',
        next: 'dscr-check',
      },
    ],
  },
  'dscr-check': {
    narration:
      "Mia's bakery nets about $4,800 a month after expenses. The new loan payment would run about $650 a " +
      'month. She has no other business debt.',
    prompt: "What's her approximate DSCR here, and is it enough?",
    choices: [
      {
        label: 'About 7.4 ($4,800 \u00f7 $650), comfortably above the 1.25 most lenders want to see',
        feedback: "Correct math, and that's a strong cushion, plenty of room to absorb a slow month without missing a payment.",
        next: 'followup-question',
      },
      {
        label: "Not sure, but it feels tight",
        feedback:
          'Running the actual number matters here: $4,800 net income against a $650 payment is a DSCR around ' +
          '7.4, well above the roughly 1.25 minimum most lenders look for. The file is in better shape than it feels.',
        next: 'followup-question',
      },
    ],
  },
  'followup-question': {
    narration: "A week later, the loan officer emails with one more question about a gap in last year's deposits.",
    prompt: 'How does Mia respond?',
    choices: [
      {
        label: 'Explain the gap right away: a two-week closure for a kitchen repair',
        feedback:
          'Answering a follow-up promptly, with the real reason, is how most applications actually get ' +
          'approved. A reviewer asking a question is giving her a chance to clear it up, not failing her.',
        next: 'after-funding',
      },
      {
        label: "Don't respond, hope it resolves itself",
        feedback:
          'Unanswered follow-ups are one of the most common ways a fundable file stalls out. The gap doesn\u2019t ' +
          'explain itself.',
        next: 'after-funding-recovery',
      },
    ],
  },
  'after-funding-recovery': {
    narration:
      'Three weeks of silence later, Mia finally calls back and explains the closure was a kitchen repair, not ' +
      'a revenue problem. The file moves forward, just later than it needed to.',
    prompt: null,
    choices: [{ label: 'Continue', feedback: null, next: 'after-funding' }],
  },
  'after-funding': {
    narration: "Mia's approved for $19,400. The cooler and oven get installed within two weeks.",
    prompt: 'What does she do with the funds?',
    choices: [
      {
        label: 'Spend it exactly on the cooler and oven, as stated in the application',
        feedback:
          'Use-of-funds discipline matters even after the money lands, some programs can and do audit it, and ' +
          "it's the easiest commitment to keep since it's also what she actually needed.",
        next: 'end',
      },
      {
        label: "Use part of it to cover a slow month's payroll instead",
        feedback:
          'Plans can genuinely change, but the move that protects her is calling the lender before redirecting ' +
          'funds, not after. Quietly repurposing financing can trigger exactly the kind of review nobody wants.',
        next: 'end',
      },
    ],
  },
  end: {
    narration:
      "Eight months later, Mia's made every payment on time. When she needs a second loan for a delivery van, " +
      'the same CDFI loan officer already knows her file, and approves it in half the time.',
    isEnd: true,
  },
};

export default function LendingScenario() {
  const [nodeId, setNodeId] = useState(START);
  const [pending, setPending] = useState(null); // { feedback, next } after a choice, before Continue
  const [stepCount, setStepCount] = useState(0);

  const node = NODES[nodeId];

  function choose(choice) {
    setStepCount((n) => n + 1);
    if (!choice.feedback) {
      setNodeId(choice.next);
      return;
    }
    setPending({ feedback: choice.feedback, next: choice.next });
  }

  function continueOn() {
    setNodeId(pending.next);
    setPending(null);
  }

  function restart() {
    setNodeId(START);
    setPending(null);
    setStepCount(0);
  }

  if (node.isEnd) {
    return (
      <div className="scenario-card">
        <div className="scenario-narration">{node.narration}</div>
        <div className="scenario-end">
          <p>
            That's the scenario. The decisions in it, how much to ask for, what counts as a specific use of
            funds, how to read a factor rate, what DSCR actually means for a real file, are the same ones your
            own application runs into. Run them against your own numbers next.
          </p>
          <div className="scenario-end-actions">
            <a className="btn btn-primary" href="/">
              Start your own interview
            </a>
            <button type="button" className="btn btn-secondary" onClick={restart}>
              Try the scenario again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="scenario-card">
      <div className="scenario-step">Step {stepCount + 1}</div>
      <div className="scenario-narration">{node.narration}</div>

      {pending ? (
        <>
          <p className="scenario-feedback">{pending.feedback}</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={continueOn}>
            Continue
          </button>
        </>
      ) : (
        <>
          {node.prompt && <p className="scenario-prompt">{node.prompt}</p>}
          <div className="scenario-choices">
            {node.choices.map((choice) => (
              <button
                type="button"
                key={choice.label}
                className="scenario-choice-btn"
                onClick={() => choose(choice)}
              >
                {choice.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
