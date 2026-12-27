import { useState } from 'react';
import LendingScenario from '../components/LendingScenario.jsx';
import CaseStudy, { SET_SIZE as CASE_STUDY_COUNT } from '../components/CaseStudy.jsx';
import CASE_STUDIES from '../caseStudies.js';

const CASE_STUDY_POOL_SIZE = CASE_STUDIES.length;

// A free-standing curriculum, given the same weight as the rest of the app.
// Every claim here is either a well-established historical fact, a named
// program, or a plain explanation of how this app's own scoring works,
// nothing invented or dressed up with a fake statistic.

const MODULES = [
  {
    id: 'what-is-microfinance',
    nav: 'What microfinance is',
    title: 'What microfinance actually is',
    body: (
      <>
        <p>
          Microfinance started as a direct answer to a specific failure: traditional banks wouldn't lend small
          amounts to poor or informal-sector borrowers, because the paperwork and underwriting cost more than the
          loan was worth. In the 1970s, economist Muhammad Yunus began lending small, uncollateralized amounts to
          villagers in Bangladesh, which grew into Grameen Bank, built on group lending and peer accountability
          instead of collateral. The approach spread worldwide and eventually took root in the U.S. in a different
          form.
        </p>
        <p>
          In the U.S. today, the closest equivalent is the CDFI, a Community Development Financial Institution,
          certified by the U.S. Treasury's CDFI Fund specifically to lend in communities and to borrowers that
          conventional banks routinely pass on: newer businesses, thinner credit files, smaller loan amounts than
          a bank branch can profitably underwrite. The SBA's Microloan Program works alongside CDFIs and nonprofit
          lenders for the same reason, loans up to $50,000, often paired with required business counseling.
        </p>
        <p>
          The core idea hasn't changed since Grameen Bank: a small amount of capital, underwritten with more
          flexibility than a conventional bank uses, paired with hands-on technical support, can make an
          otherwise-overlooked business bankable, even when its paper credit profile alone wouldn't clear a
          conventional underwriting bar.
        </p>
      </>
    ),
  },
  {
    id: 'loans-grants',
    nav: 'Loans vs. grants',
    title: 'Loans, grants, and everything in between',
    body: (
      <>
        <p>
          <strong>A loan</strong> is borrowed money. You repay the principal plus interest, on a schedule, whether
          or not the investment it funded pays off. A loan default can mean lost collateral, a damaged credit
          file, or a lawsuit, depending on how it was structured.
        </p>
        <p>
          <strong>A grant</strong> is money you keep. No repayment, ever. The tradeoff shows up fast: grants are
          competitive, usually restricted to a specific use, location, industry, or owner demographic, and run on
          a fixed cycle rather than being available whenever you need capital. Treat a grant application as a
          bonus to pursue in parallel, never as your core financing plan, since most applicants to any given grant
          round don't receive one.
        </p>
        <p>
          <strong>A microloan</strong> is simply a small-dollar loan, typically under $50,000, built for borrowers
          a conventional bank loan product isn't sized or underwritten for.
        </p>
        <p>
          <strong>A revolving loan fund</strong> is money a city, county, or nonprofit relends: your repaid
          principal becomes the next business's loan. These often carry below-market rates because the fund's
          goal is community development.
        </p>
        <p>
          In practice, most funding plans for a small business end up being a mix, a loan to cover the bulk of a purchase,
          a grant pursued in parallel for part of the gap, and savings or a partner covering what's left. This
          app's funding plan feature builds exactly that kind of stack from your actual matches.
        </p>
      </>
    ),
  },
  {
    id: 'five-cs',
    nav: 'How lenders evaluate you',
    title: 'How a lender actually sees you',
    body: (
      <>
        <p>
          Underwriters have used some version of the same five factors, often called the "five Cs of credit," for
          decades. Knowing them tells you exactly what a reviewer is actually trying to answer when they ask you something.
        </p>
        <ul className="learn-list">
          <li><strong>Character</strong>: your track record, credit history, and reliability as a borrower.</li>
          <li><strong>Capacity</strong>: can the business's actual cash flow cover the new payment, on top of
            whatever debt it already carries.</li>
          <li><strong>Capital</strong>: how much of your own money is already in the business, a lender rarely
            wants to fund 100% of a venture you haven't personally invested in.</li>
          <li><strong>Collateral</strong>: what secures the loan if repayment stops, equipment, inventory, or a
            personal guarantee.</li>
          <li><strong>Conditions</strong>: the loan's purpose, your industry's risk profile, and the broader
            economic conditions at the time.</li>
        </ul>
        <p>
          This app's readiness score is built around the same logic: time in business and revenue stability speak
          to capacity, the completeness of your profile and the specificity of your answers speak to character,
          and your loan-to-revenue ratio speaks to whether the ask itself is reasonable against what the business
          actually brings in. None of it is a black box; every factor maps to something an underwriter would
          ask about anyway.
        </p>
      </>
    ),
  },
  {
    id: 'common-mistakes',
    nav: 'What sinks an application',
    title: 'What actually sinks an application',
    body: (
      <>
        <p>
          Most declines aren't about a business being unfundable, they're about a file that never gave a reviewer
          enough to say yes. A few patterns show up constantly:
        </p>
        <ul className="learn-list">
          <li><strong>Incomplete or inconsistent financials.</strong> A reviewer who has to guess at your numbers
            will assume the worst version of the guess.</li>
          <li><strong>Asking for more than the business can service.</strong> A loan sized against hope rather
            than actual cash flow is the single fastest way to a decline.</li>
          <li><strong>A vague use of funds.</strong> "Working capital" tells a lender nothing. "An $18,000 van to
            double weekly service capacity" tells them exactly what the money does and why it should pay for
            itself.</li>
          <li><strong>Treating the application as one shot.</strong> A reviewer who asks a follow-up question is
            giving you a chance to fix the file, not failing you. Most applications involve at least one
            round of back and forth.</li>
          <li><strong>Applying to exactly one lender.</strong> Eligibility criteria and risk appetite vary widely
            between programs; a decline from one CDFI says very little about your odds with another.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'predatory-lending',
    nav: 'Avoiding predatory lending',
    title: 'Spotting and avoiding predatory lending',
    body: (
      <>
        <p>
          The same funding gap that microfinance exists to close is also exploited by lenders charging effective
          rates far above anything a CDFI or SBA program would offer, often to the businesses least able to
          absorb it. A few warning signs are worth knowing cold:
        </p>
        <ul className="learn-list">
          <li><strong>Guaranteed approval regardless of financials.</strong> Every legitimate lender underwrites;
            one that doesn't is pricing in the risk somewhere else, usually the rate.</li>
          <li><strong>Pressure to sign the same day.</strong> A legitimate offer survives you reading it overnight
            and showing it to someone else first.</li>
          <li><strong>A "factor rate" instead of a clear APR.</strong> A factor rate (like 1.3) is built to be hard
            to compare against a stated interest rate; ask directly for the APR before agreeing to anything.</li>
          <li><strong>Daily or weekly automatic withdrawals from your bank account.</strong> Common in merchant
            cash advances, and brutal on cash flow precisely when a business is under stress.</li>
          <li><strong>A confession-of-judgment clause.</strong> This lets a lender obtain a judgment against you
            without a court hearing if you miss a payment; several states have banned them for exactly this
            reason.</li>
        </ul>
        <p>
          Before signing anything, you can confirm a lender's CDFI certification on the Treasury CDFI Fund's own
          site, and a free SBDC or SCORE advisor (see the next section) will review a financing offer with you at
          no cost before you commit to it.
        </p>
      </>
    ),
  },
  {
    id: 'free-help',
    nav: 'Where to get free help',
    title: 'Where to get free help',
    body: (
      <>
        <p>
          None of this has to be figured out alone. These organizations are free to use, and none of them are a
          lead-generation funnel for a lender you'd pay a referral fee into:
        </p>
        <ul className="learn-list">
          <li><strong>Small Business Development Centers (SBDCs).</strong> Free, in-depth advising funded by the
            SBA, present in every state, usually hosted at a local university or economic development agency.
            Good for financial projections, business plans, and reviewing a loan offer before you sign.</li>
          <li><strong>SCORE.</strong> Free one-on-one mentoring from experienced and often retired business
            owners. Good for a second opinion, strategy, and practicing how you'll talk to a lender.</li>
          <li><strong>CDFI intermediaries.</strong> Many CDFIs pair financing with their own free technical
            assistance, help with the application itself, not just the money.</li>
          <li><strong>Your state or local economic development office.</strong> Often the fastest way to find out
            about city- or county-level grant and loan funds that never show up in a national search.</li>
        </ul>
        <p>
          This app's advisor bridge points to the same organizations directly from your results. Talk to a person
          for a legal question, a complex deal, or anytime you're stuck and can't tell why.
        </p>
      </>
    ),
  },
  {
    id: 'reading-financials',
    nav: 'Reading your financials',
    title: 'Reading your own financial statements',
    body: (
      <>
        <p>
          Three documents tell a lender almost everything they want to know, and understanding what each one
          actually shows makes every other lesson here click into place.
        </p>
        <p>
          <strong>The income statement (P&L)</strong> shows revenue minus expenses over a period, a month, a
          quarter, a year, landing on net income. It answers "did the business make money?" A lender typically
          wants two to three years of these to see a trend, not just one good month.
        </p>
        <p>
          <strong>The balance sheet</strong> is a snapshot at one moment: what the business owns (assets), what it
          owes (liabilities), and the difference (owner's equity). It answers "what does this business actually
          have?" A business can be profitable on paper and still have a thin balance sheet if most of what it owns
          is tied up in inventory or receivables that haven't turned into cash yet.
        </p>
        <p>
          <strong>The cash flow statement</strong> is the one owners most often skip, and the one that explains
          why a profitable business can still fail: profit is an accounting figure, cash is what's actually in the
          account. A business can show $50,000 in net income and still bounce a payroll check if that income is
          sitting in unpaid invoices. This is exactly what this app's own cash-flow projection tool is for,
          working out, month by month, whether the cash is actually there when a payment comes due.
        </p>
        <p>
          One ratio ties it together: <strong>debt service coverage ratio (DSCR)</strong>, your net operating
          income divided by your total debt payments. Most lenders want to see at least 1.25, meaning the business
          generates 25% more than it needs just to cover debt, enough cushion to absorb a slow month without
          missing a payment.
        </p>
      </>
    ),
  },
  {
    id: 'loan-documents',
    nav: 'Reading loan documents',
    title: 'Reading the loan documents before you sign',
    body: (
      <>
        <p>
          The terms that actually matter are rarely in the sales conversation, they're in the documents, and most
          of them use the same handful of terms across almost every lender.
        </p>
        <ul className="learn-list">
          <li><strong>Promissory note.</strong> The core IOU: principal, rate, term, payment schedule, and exactly
            what counts as a default. Read the default section closely, it often triggers on more than just a
            missed payment.</li>
          <li><strong>Personal guarantee.</strong> Even if your business is an LLC or corporation, a personal
            guarantee makes you individually liable for the debt if the business can't pay. Most small-business
            loans require one; it's normal, but it means the liability shield of your entity doesn't apply to this
            debt.</li>
          <li><strong>UCC-1 filing.</strong> A public lien a lender files against specific business assets (or
            "all assets") as collateral. You can search your own business name in your state's UCC database to
            see what's already filed against it, worth doing before you apply anywhere else.</li>
          <li><strong>Covenants.</strong> Ongoing promises baked into the loan: maintain insurance, don't take on
            additional debt without permission, submit financials annually. Breaking a covenant can trigger
            default even if every payment has been made on time.</li>
          <li><strong>Prepayment penalty.</strong> Some loans charge a fee for paying off the balance early,
            because the lender loses expected interest income. Worth asking about directly if you think you might
            want to refinance or pay ahead of schedule.</li>
        </ul>
        <p>
          None of this is a reason to avoid borrowing, it's exactly what a free SBDC or SCORE advisor will read
          with you line by line before you sign, at no cost.
        </p>
      </>
    ),
  },
  {
    id: 'programs-compared',
    nav: 'Programs, side by side',
    title: 'The major programs, side by side',
    body: (
      <>
        <p>
          "SBA loan" isn't one thing. The three SBA programs you'll run into most, plus the CDFI/community lane,
          are built for genuinely different situations:
        </p>
        <ul className="learn-list">
          <li><strong>SBA 7(a).</strong> The general-purpose SBA loan, up to $5 million, usable for working
            capital, equipment, or buying a business. The most flexible, and usually the slowest to close, weeks
            to a few months, since the lender underwrites to both SBA and its own standards.</li>
          <li><strong>SBA 504.</strong> Built specifically for real estate and major fixed equipment, not working
            capital. Structured as a bank loan plus a second loan from a Certified Development Company (CDC),
            typically requiring a smaller down payment than a conventional commercial real estate loan.</li>
          <li><strong>SBA Microloan.</strong> Up to $50,000, delivered through nonprofit intermediaries rather
            than banks, and frequently paired with required business counseling. Built for exactly the gap a
            conventional bank loan isn't sized for.</li>
          <li><strong>CDFI and community loan funds.</strong> Terms vary lender to lender, but generally close
            faster than SBA programs and underwrite with more flexibility, often in exchange for a smaller loan
            ceiling or a somewhat higher rate than SBA pricing.</li>
        </ul>
        <p>
          The practical takeaway: a $15,000 equipment purchase and a $2 million building purchase are not looking
          for the same program, and "I heard SBA loans are good" isn't specific enough to act on. This app's
          matching only surfaces programs that actually fit your amount, purpose, and situation, for exactly this
          reason.
        </p>
      </>
    ),
  },
  {
    id: 'grant-writing',
    nav: 'Writing a competitive grant',
    title: 'Writing a grant application that actually gets read',
    body: (
      <>
        <p>
          Most grant applications aren't rejected for being a bad business, they're rejected for being a generic
          one. A few habits separate the applications that make it to a final round:
        </p>
        <ul className="learn-list">
          <li><strong>Read the scoring rubric first, if there is one.</strong> Most grant programs score against
            stated criteria. Write directly to those criteria, in that order, rather than a general narrative
            about the business.</li>
          <li><strong>Use specific numbers, not mission statements.</strong> "We serve the community" convinces no
            one. "We've served 1,200 households in the last year and this grant funds the equipment to serve 400
            more" gives a reviewer something concrete to score.</li>
          <li><strong>Show capability, not just need.</strong> Plenty of applicants demonstrate real need; fewer
            demonstrate they can actually execute the plan. Your track record, even a short one, is evidence a
            reviewer can point to.</li>
          <li><strong>Make the budget narrative match the budget.</strong> Every line item in your budget should
            be explained somewhere in your narrative. A reviewer who sees a number with no explanation treats it
            as unjustified.</li>
          <li><strong>Follow the format instructions exactly.</strong> Word counts, required attachments, file
            formats, page limits, a meaningful share of applications get disqualified on format alone, before a
            reviewer reads a single sentence of content.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'after-funding',
    nav: 'After the money lands',
    title: 'After the money lands',
    body: (
      <>
        <p>
          Getting approved isn't the finish line, what you do in the first year after funding shapes whether this
          is the last loan you'll ever need help with or the first of several.
        </p>
        <ul className="learn-list">
          <li><strong>Spend it on what you said you'd spend it on.</strong> Most CDFI and SBA financing requires
            use-of-funds discipline, and some programs can audit this. If your plans genuinely change, call your
            lender before you redirect the money, not after.</li>
          <li><strong>Keep up with reporting requirements.</strong> Many grants and some loan programs require
            periodic updates on outcomes, jobs created, revenue, whatever the program tracks. Missing these can
            affect your standing for future funding from the same source.</li>
          <li><strong>Keep business and personal finances separate,</strong> even once the money is in your
            account. Commingled funds make your own bookkeeping harder and weaken the liability protection an LLC
            or corporation is supposed to give you.</li>
          <li><strong>Make every payment on time, on purpose.</strong> A clean repayment history on this loan is
            the single biggest factor in qualifying for a larger amount, at a better rate, the next time you need
            capital.</li>
          <li><strong>Treat the lender relationship as ongoing, not transactional.</strong> A loan officer who's
            watched you repay reliably is far more likely to advocate for you internally on your next
            application, or point you to a program you wouldn't have found on your own.</li>
        </ul>
      </>
    ),
  },
];

const TOP_TABS = [
  { id: 'lessons', label: 'Lessons' },
  { id: 'scenario', label: 'Practice scenario' },
  { id: 'case-studies', label: 'Case studies' },
];

export default function Learn() {
  const [topTab, setTopTab] = useState('lessons');
  const [activeId, setActiveId] = useState(MODULES[0].id);
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];
  const activeIndex = MODULES.findIndex((m) => m.id === activeId);

  return (
    <div className="page-wide learn-page">
      <div className="learn-header">
        <div className="card-eyebrow">Microfinance curriculum</div>
        <h1>Understand microfinance before you need it</h1>
        <p className="hero-subtitle">
          Lessons on how small-business funding actually works, a scenario where you make the decisions
          yourself, and a set of case studies you can test your own judgment against. No account needed.
        </p>
      </div>

      <div className="results-tabs learn-top-tabs" role="tablist" aria-label="Curriculum sections">
        {TOP_TABS.map((t) => (
          <button
            type="button"
            key={t.id}
            role="tab"
            aria-selected={topTab === t.id}
            className={`results-tab${topTab === t.id ? ' results-tab-active' : ''}`}
            onClick={() => setTopTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {topTab === 'lessons' && (
        <div className="learn-layout">
          <nav className="learn-nav" aria-label="Lessons">
            {MODULES.map((m, i) => (
              <button
                type="button"
                key={m.id}
                className={`learn-nav-item${m.id === activeId ? ' learn-nav-item-active' : ''}`}
                onClick={() => setActiveId(m.id)}
              >
                <span className="learn-nav-num">{String(i + 1).padStart(2, '0')}</span>
                {m.nav}
              </button>
            ))}
          </nav>

          <div className="learn-content">
            <div className="learn-content-kicker">Lesson {activeIndex + 1} of {MODULES.length}</div>
            <h2>{active.title}</h2>
            <div className="learn-body">{active.body}</div>

            <div className="learn-pager">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={activeIndex === 0}
                onClick={() => setActiveId(MODULES[activeIndex - 1].id)}
              >
                ← Previous
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={activeIndex === MODULES.length - 1}
                onClick={() => setActiveId(MODULES[activeIndex + 1].id)}
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}

      {topTab === 'scenario' && (
        <div className="learn-content learn-content-standalone">
          <div className="learn-content-kicker">Practice scenario</div>
          <h2>Walk through a real funding decision</h2>
          <p className="scenario-intro">
            Mia runs a bakery and needs to replace equipment that just failed. Make her decisions for her, how
            much to ask for, which lender to approach, what her numbers actually mean, and see where each one
            leads. Every choice moves the story forward, there's no score, just the same judgment a real file
            depends on.
          </p>
          <LendingScenario />
        </div>
      )}

      {topTab === 'case-studies' && (
        <div className="learn-content learn-content-standalone">
          <div className="learn-content-kicker">Case studies</div>
          <h2>Case studies: what would you do?</h2>
          <p className="scenario-intro">
            A fresh set of {CASE_STUDY_COUNT} short, realistic funding situations pulled at random from a pool
            of {CASE_STUDY_POOL_SIZE}, covering loans versus grants, how lenders actually evaluate a file,
            predatory lending red flags, loan documents, program fit, and more. Pick what you'd actually do,
            see the best answer and why, then draw a new set any time.
          </p>
          <CaseStudy />
        </div>
      )}
    </div>
  );
}
