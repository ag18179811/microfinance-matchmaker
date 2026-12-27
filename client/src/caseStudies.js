// A pool of short, realistic funding-decision case studies. Each one is a
// made-up business facing a situation small-business owners actually run
// into, with a best answer grounded in the same real lending logic used
// throughout the rest of the app (five Cs, DSCR, use-of-funds specificity,
// factor rates, SBA/CDFI program rules, loan-document terms). The business
// and numbers in each case are invented; the underlying lending facts are
// not.

const CASE_STUDIES = [
  {
    category: 'Loan vs. grant',
    scenario:
      "A landscaping company owner needs $12,000 for a used truck and a trailer. She finds a small-business grant with a deadline six weeks out, and a CDFI loan she could close in two weeks.",
    question: 'What should she do?',
    choices: [
      'Wait six weeks for the grant decision before buying the truck',
      'Apply for the CDFI loan now and apply for the grant in parallel, since neither is guaranteed and she needs the truck sooner',
      'Skip the grant entirely since grants take too long to ever be worth applying for',
    ],
    correct: 1,
    explain:
      'Grants are competitive and run on their own cycle, most applicants to any round do not receive one. Pursuing the loan now and the grant in parallel gets the truck financed on a timeline she controls, without giving up a real shot at free money later.',
  },
  {
    category: 'Loan vs. grant',
    scenario:
      'A woman-owned bookkeeping firm qualifies for a $5,000 local grant restricted to women-owned businesses, and also for a $5,000 microloan at a reasonable rate. The owner only needs $5,000 total.',
    question: 'Which should she pursue first?',
    choices: [
      'The microloan, because loans always close faster',
      'The grant, since it covers the full need and never has to be repaid',
      'Both at once for the full $10,000, since more funding is always better',
    ],
    correct: 1,
    explain:
      "When a grant alone covers the actual need and she qualifies, there's no reason to take on repayable debt for the same amount. Borrowing the full $10,000 just to have it isn't a plan, it's an unexplained use of funds a reviewer will ask about.",
  },
  {
    category: 'Loan vs. grant',
    scenario:
      "A food truck owner is told by an acquaintance that grants are 'free government money anyone can get' and decides to build his entire $40,000 expansion plan around grant funding alone.",
    question: "What's the problem with that plan?",
    choices: [
      'There is no problem, grants are guaranteed once you apply',
      'Grants are competitive, restricted, and run on fixed cycles, so building a plan around grants alone leaves no funding if he does not win one',
      'Grants can only be used by nonprofits, so his plan will be rejected automatically',
    ],
    correct: 1,
    explain:
      'Grants are real funding, but most applicants to any given round do not receive one. A funding plan built entirely on a competitive, uncertain source has no fallback if that one source does not come through.',
  },
  {
    category: 'Loan vs. grant',
    scenario:
      'A brewery owner wins a $15,000 economic development grant restricted to purchasing new fermentation equipment. Partway through the year, a different piece of equipment breaks and he considers using the grant funds to fix it instead.',
    question: 'What should he do?',
    choices: [
      "Quietly redirect the funds, it's the same business either way",
      'Contact the grant program before redirecting any funds, since most grants require spending on the stated purpose and can audit it',
      'Return the entire grant rather than ask',
    ],
    correct: 1,
    explain:
      'Grant funds are usually restricted to a stated use, and some programs audit it. Calling the program before redirecting anything is the move that protects him; quietly repurposing it risks having to repay the grant or losing eligibility for future funding from that source.',
  },
  {
    category: 'Loan vs. grant',
    scenario:
      "A new nonprofit thrift store is approached by a company offering a 'business grant' that requires a $200 processing fee paid upfront before any funds are released.",
    question: 'How should the owner handle this offer?',
    choices: [
      'Pay the fee, legitimate grants sometimes charge small processing costs',
      'Treat it as a red flag and verify the program directly through a known source like a state economic development office before paying anything',
      'Pay it only if they promise a full refund',
    ],
    correct: 1,
    explain:
      'Legitimate grant programs do not require an upfront fee to apply or receive funds. A fee-to-receive-money structure is a common scam pattern, worth verifying independently before sending anything.',
  },
  {
    category: 'How lenders evaluate you',
    scenario:
      "A tutoring business owner has strong revenue but has never personally put any money into the business, everything so far has come from client payments and a credit card.",
    question: 'Which of the five Cs does this weaken most?',
    choices: ['Character', 'Capital', 'Conditions'],
    correct: 1,
    explain:
      "Capital is about how much of the owner's own money is already invested in the business. A lender rarely wants to fund a venture the owner hasn't personally put anything into, it reads as the owner having nothing at stake if things go wrong.",
  },
  {
    category: 'How lenders evaluate you',
    scenario:
      'An auto repair shop has a DSCR of 0.95, meaning its monthly income is slightly below what the requested loan payment would require.',
    question: 'What does this mean for the application?',
    choices: [
      'It will be approved easily since 0.95 is close to 1.0',
      "The business's cash flow does not currently cover the proposed payment, which is a real capacity problem, not a minor one",
      'DSCR only matters for real estate loans, so it is irrelevant here',
    ],
    correct: 1,
    explain:
      'A DSCR below 1.0 means the cash flow literally does not cover the proposed payment before anything else happens. Most lenders want to see at least 1.25, a cushion above 1.0, not just barely under it.',
  },
  {
    category: 'How lenders evaluate you',
    scenario:
      'A catering company owner has a thin personal credit history but 12 years of steady, well-documented catering contracts and on-time vendor payments.',
    question: 'What is this a strong example of?',
    choices: [
      'Collateral',
      "Character, demonstrated through a track record even without a long formal credit file",
      'Conditions',
    ],
    correct: 1,
    explain:
      "Character covers track record and reliability as a borrower, which can be shown through consistent business history and payment behavior, not only a personal credit score. A thin credit file is not automatically disqualifying when there's other evidence of reliability.",
  },
  {
    category: 'How lenders evaluate you',
    scenario:
      "A construction contractor is applying for a loan to buy equipment, right as a citywide downturn in construction permits is making local headlines.",
    question: 'Which of the five Cs is most directly affected by that downturn?',
    choices: ['Capital', 'Collateral', 'Conditions'],
    correct: 2,
    explain:
      "Conditions covers the broader economic environment and industry risk at the time of the loan, not just the business's own numbers. A reviewer will factor in a sector-wide downturn even if this specific contractor's own file looks fine.",
  },
  {
    category: 'How lenders evaluate you',
    scenario:
      'A boutique clothing store offers no collateral and no personal guarantee option, hoping the loan can rely entirely on strong recent sales.',
    question: "What's the realistic outcome?",
    choices: [
      'Most small-business lenders will still want some form of collateral or personal guarantee, strong sales alone rarely replaces it',
      'Strong recent sales alone are always enough collateral for any loan size',
      'Collateral is only required for loans over $1 million',
    ],
    correct: 0,
    explain:
      'Collateral and personal guarantees exist to give a lender a way to recover some of the debt if repayment stops. Most small-business loans require one or the other regardless of how strong recent sales look, sales can change quickly in ways a lender has to plan around.',
  },
  {
    category: 'Cash flow and DSCR',
    scenario:
      'A dog grooming business nets $3,200 a month after expenses. It already has one small equipment loan with a $400 monthly payment, and is considering a second loan with a $900 monthly payment.',
    question: 'What is the approximate combined DSCR if the second loan is added?',
    choices: ['About 2.46 ($3,200 \u00f7 $1,300)', 'About 8.0 ($3,200 \u00f7 $400)', 'About 3.56 ($3,200 \u00f7 $900)'],
    correct: 0,
    explain:
      "DSCR has to account for all debt payments combined, not just the new one. $400 plus $900 is $1,300 in total monthly debt service, and $3,200 divided by $1,300 is about 2.46, comfortably above the roughly 1.25 minimum most lenders look for.",
  },
  {
    category: 'Cash flow and DSCR',
    scenario:
      "A seasonal landscaping business makes most of its money April through October and very little in winter. Annually it nets $54,000, which averages to $4,500 a month, but a lender is evaluating a loan with a flat $900 monthly payment.",
    question: "What's the real risk here, even though the annual average DSCR looks fine?",
    choices: [
      'There is no real risk, the annual average is what matters',
      'A flat monthly payment during the slow winter months could still strain cash flow even though the yearly average covers it comfortably',
      'Seasonal businesses are never eligible for loans',
    ],
    correct: 1,
    explain:
      "An annual average can hide a seasonal cash crunch. A flat payment due every month, including the slow months when there's little revenue coming in, is a real risk a smart application addresses directly, sometimes by requesting seasonal or graduated payment terms.",
  },
  {
    category: 'Cash flow and DSCR',
    scenario:
      "A yoga studio owner is asked for her DSCR and answers with her studio's profit margin percentage instead.",
    question: "What's the mistake?",
    choices: [
      'There is no mistake, profit margin and DSCR are the same thing',
      'DSCR is net operating income divided by total debt payments, a completely different calculation from a profit margin percentage',
      'DSCR only applies to businesses with employees',
    ],
    correct: 1,
    explain:
      'Profit margin measures profitability as a share of revenue. DSCR specifically measures whether income covers debt payments, a different question entirely, and conflating the two in an application signals she has not actually run the number a reviewer is asking for.',
  },
  {
    category: 'Cash flow and DSCR',
    scenario:
      'A small bakery is profitable on paper, $38,000 in net income last year, but recently had to delay a vendor payment because the cash was not in the account yet.',
    question: "What's the most likely explanation?",
    choices: [
      'The books must be fraudulent',
      'A meaningful part of that $38,000 is probably sitting in unpaid customer invoices or inventory, not yet converted to cash on hand',
      'Net income and cash on hand are always identical for a bakery',
    ],
    correct: 1,
    explain:
      "This is the classic gap between profit and cash: income is recognized when earned, not necessarily when it's actually collected. A profitable business can still run short on literal cash in the bank, which is exactly what a cash flow statement is built to catch.",
  },
  {
    category: 'Cash flow and DSCR',
    scenario:
      'A commercial cleaning company has zero existing debt and is requesting a loan with a $1,100 monthly payment against $2,000 in average monthly net income.',
    question: "What's the realistic read on this request?",
    choices: [
      'A DSCR around 1.8 is strong, there is no concern here',
      'A DSCR around 1.8 is acceptable, but a payment that size relative to income leaves limited room for a slow month, worth examining before committing',
      'DSCR does not apply when there is no existing debt',
    ],
    correct: 1,
    explain:
      '$2,000 divided by $1,100 is about 1.8, which clears the common 1.25 minimum, but a payment that takes up more than half of monthly income still leaves a thinner cushion than it might first appear, worth stress-testing against a genuinely slow month before signing.',
  },
  {
    category: 'Spotting predatory lending',
    scenario:
      "An online lender tells a hair salon owner she's 'guaranteed approved regardless of credit or revenue' within the hour, no documents needed.",
    question: "What should this tell her?",
    choices: [
      "That she found an unusually generous lender",
      'That every legitimate lender underwrites something, and one that skips it entirely is pricing the risk in somewhere else, usually the rate',
      'That the loan is interest-free since no underwriting happened',
    ],
    correct: 1,
    explain:
      'Guaranteed approval regardless of financials is one of the clearest predatory-lending red flags. The lender still has to account for risk somewhere, and when it is not in underwriting, it almost always shows up in the rate.',
  },
  {
    category: 'Spotting predatory lending',
    scenario:
      'A lender offers a small business a loan at a "1.4 factor rate" repaid over four months, and tells the owner factor rates are simpler than APR so there is no need to convert it.',
    question: "What's the right move?",
    choices: [
      'Accept the explanation and sign',
      'Convert the factor rate to an effective APR before deciding, since factor rates are structured in a way that makes the true cost hard to compare',
      'Ask for a lower factor rate instead of asking about APR',
    ],
    correct: 1,
    explain:
      'A factor rate is built to be hard to compare against a stated interest rate. Converting it to an effective APR, especially over a short term like four months, usually reveals a cost far higher than it first appears, and that comparison is exactly the question a factor rate is designed to discourage.',
  },
  {
    category: 'Spotting predatory lending',
    scenario:
      "A merchant cash advance company wants to set up daily automatic withdrawals from a coffee shop's bank account, starting the day after funding.",
    question: "What's the real risk of daily withdrawals specifically?",
    choices: [
      'There is no added risk, daily withdrawals are just a payment schedule choice',
      'Daily withdrawals hit cash flow hardest during a slow week, exactly when the business can least afford it',
      'Daily withdrawals are illegal in all states',
    ],
    correct: 1,
    explain:
      'Daily or weekly automatic withdrawals are common in merchant cash advances and are brutal on cash flow precisely because they keep pulling money out during slow periods, when a business has the least room to absorb it.',
  },
  {
    category: 'Spotting predatory lending',
    scenario:
      'A loan agreement for an equipment purchase contains a confession-of-judgment clause the salesperson describes as "standard paperwork."',
    question: "What does a confession-of-judgment clause actually do?",
    choices: [
      'It gives the borrower extra time to cure a missed payment before any action',
      'It lets the lender obtain a judgment against the borrower without a court hearing if a payment is missed',
      'It only applies if the business files for bankruptcy',
    ],
    correct: 1,
    explain:
      "A confession-of-judgment clause waives the borrower's right to a court hearing before a judgment is entered against them. Several states have banned these clauses specifically because of how one-sided they are, and it is worth refusing to sign or getting it reviewed before agreeing.",
  },
  {
    category: 'Spotting predatory lending',
    scenario:
      'A lender pressures a daycare owner to sign a financing agreement the same day it is presented, saying the rate "expires at midnight."',
    question: 'How should she read that pressure?',
    choices: [
      'As a normal part of competitive lending',
      'As a warning sign, since a legitimate offer usually survives being read overnight and shown to someone else first',
      'As a sign the rate must be unusually good',
    ],
    correct: 1,
    explain:
      "Pressure to sign the same day is a classic predatory-lending pattern. A legitimate lender's offer does not depend on signing before you've had a chance to read it carefully or get a second opinion, from a free SBDC or SCORE advisor, for instance.",
  },
  {
    category: 'Reading loan documents',
    scenario:
      "An LLC-owned pet grooming business is asked to sign a personal guarantee on a $25,000 equipment loan, and the owner assumes the LLC protects her personally either way.",
    question: "Is her assumption about the LLC's protection correct?",
    choices: [
      'Yes, an LLC always protects the owner regardless of what is signed',
      'No, a personal guarantee specifically makes her individually liable for that debt, overriding the LLC\u2019s liability shield for this loan',
      'Only if the LLC has fewer than five employees',
    ],
    correct: 1,
    explain:
      "An LLC limits personal liability in general, but signing a personal guarantee specifically waives that protection for that one debt. Most small-business loans require one, which is normal, but it matters to understand what it actually does.",
  },
  {
    category: 'Reading loan documents',
    scenario:
      'A furniture refinishing shop has made every loan payment on time for two years, but let its general liability insurance lapse for three months without realizing the loan agreement required continuous coverage.',
    question: 'Could this trigger default even with a perfect payment record?',
    choices: [
      'No, only missed payments can ever trigger default',
      'Yes, if maintaining insurance was a covenant in the loan, breaking it can trigger default independent of payment history',
      'Only if the lapse lasted more than a year',
    ],
    correct: 1,
    explain:
      'Covenants are binding independent of payment history. A covenant requiring continuous insurance coverage can trigger default on its own if it lapses, even when every payment has been made exactly on time.',
  },
  {
    category: 'Reading loan documents',
    scenario:
      'A print shop owner wants to check whether any other lender already has a lien against her business equipment before taking out a new loan.',
    question: 'Where would she find that information?',
    choices: [
      'By searching her business name in her state\u2019s UCC database for existing UCC-1 filings',
      'By asking her new lender to guess based on her credit score',
      'This information is not available before a loan closes',
    ],
    correct: 0,
    explain:
      "A UCC-1 filing is a public lien record. Searching her business name in her state's UCC database shows exactly what collateral claims, if any, already exist against her assets, worth doing before applying anywhere else.",
  },
  {
    category: 'Reading loan documents',
    scenario:
      'A food truck owner wants to pay off her loan two years early once a strong season gives her the cash to do it, without checking her promissory note first.',
    question: "What should she check before paying it off early?",
    choices: [
      'Nothing, early payoff is always free',
      'Whether the loan includes a prepayment penalty, since some loans charge a fee for paying off the balance early',
      'Whether her state allows early payoff at all',
    ],
    correct: 1,
    explain:
      'Some loans charge a prepayment penalty because the lender loses expected interest income when a loan is paid off early. It is worth checking the promissory note or asking directly before assuming an early payoff saves money.',
  },
  {
    category: 'Reading loan documents',
    scenario:
      "A bookkeeping service signs a loan agreement that includes a covenant requiring the owner to get lender approval before taking on any additional debt, then six months later applies for a business credit card without mentioning it.",
    question: "What's the risk?",
    choices: [
      'None, credit cards are not considered debt under most covenants',
      'This could violate the covenant and trigger default, since covenants restricting additional debt typically do not carve out credit cards',
      'The risk only applies to loans over $100,000',
    ],
    correct: 1,
    explain:
      'A covenant restricting additional debt without lender approval usually applies broadly, including credit cards, unless it specifically says otherwise. Breaking it can trigger default even if every payment on the original loan stays current.',
  },
  {
    category: 'SBA and CDFI program fit',
    scenario:
      'A mobile car detailing business needs $4,000 for new pressure-washing equipment and is told by a friend that an SBA 7(a) loan is always the right first call for any small business.',
    question: 'Is that the best-fit program here?',
    choices: [
      'Yes, SBA 7(a) is always the best first option regardless of amount',
      'Probably not, a $4,000 ask is far below the scale a 7(a) is typically used for; an SBA Microloan or CDFI loan is sized for exactly this',
      'No, $4,000 is too small for any SBA-affiliated program to consider',
    ],
    correct: 1,
    explain:
      'SBA 7(a) loans go up to $5 million and are built for larger, more complex financing needs, which is also why they tend to be slower to close. A $4,000 equipment need is exactly the gap the SBA Microloan Program and CDFI loans are sized and built for.',
  },
  {
    category: 'SBA and CDFI program fit',
    scenario:
      'A small manufacturing business wants to buy its own warehouse building for $800,000 and assumes a CDFI loan will have the easiest terms for real estate.',
    question: 'What should she actually consider?',
    choices: [
      'An SBA 504 loan, built specifically for real estate and major fixed equipment, often with a smaller down payment than a conventional commercial mortgage',
      'A merchant cash advance, which is faster for any purchase size',
      'There is no program built specifically for real estate purchases',
    ],
    correct: 0,
    explain:
      "SBA 504 loans are structured specifically for real estate and major fixed-asset purchases, through a bank loan plus a second loan from a Certified Development Company, typically at a smaller down payment than a conventional commercial real estate loan.",
  },
  {
    category: 'SBA and CDFI program fit',
    scenario:
      'A new immigrant-owned grocery store has a thin credit file and was already declined by two traditional banks for a working capital loan.',
    question: "What kind of lender is specifically built for this situation?",
    choices: [
      'Only another traditional bank, since declines do not vary by lender type',
      'A CDFI, certified specifically to lend in underserved communities and to borrowers conventional banks routinely pass on',
      'There is no realistic financing option after two bank declines',
    ],
    correct: 1,
    explain:
      "A decline from one or two traditional banks says relatively little about eligibility with a CDFI, which exists specifically to serve newer businesses, thinner credit files, and smaller loan amounts than a bank branch can profitably underwrite.",
  },
  {
    category: 'SBA and CDFI program fit',
    scenario:
      'A contractor needs $2 million to buy a competitor\u2019s business outright, including its equipment, client contracts, and goodwill.',
    question: 'Which program is actually sized and built for a purchase like this?',
    choices: [
      'SBA Microloan, since it covers business acquisitions of any size',
      'SBA 7(a), the general-purpose SBA loan usable for buying a business, up to $5 million',
      'A local economic development grant',
    ],
    correct: 1,
    explain:
      "SBA 7(a) is the flexible, general-purpose SBA loan, usable for working capital, equipment, or buying a business, up to $5 million, which fits a $2 million acquisition far better than a microloan capped at $50,000.",
  },
  {
    category: 'SBA and CDFI program fit',
    scenario:
      "A home daycare operator hears that SBA Microloans require completing business counseling alongside the loan and considers that a dealbreaker.",
    question: 'Is that requirement actually a problem?',
    choices: [
      "Yes, it means the loan comes with unnecessary strings attached",
      "Not really, the required counseling is free, delivered by the nonprofit intermediary, and is exactly the kind of support that helps a newer business succeed with the loan",
      'No, because the counseling requirement was removed from the program years ago',
    ],
    correct: 1,
    explain:
      "SBA Microloans are frequently paired with required business counseling through the nonprofit intermediary delivering the loan, at no extra cost. For a newer business, that built-in support is a real benefit of the program, not a hidden cost.",
  },
  {
    category: 'Writing a competitive grant',
    scenario:
      'A nonprofit after-school program is writing a grant application and spends most of its narrative describing how passionate the founder is about education.',
    question: "What's missing that would make this application stronger?",
    choices: [
      'Nothing, passion is the most persuasive thing a reviewer can read',
      "Specific numbers: how many students served, what the grant funds would add, tied directly to the program's published scoring rubric",
      'A longer narrative section with more adjectives',
    ],
    correct: 1,
    explain:
      '"We serve the community" convinces no reviewer by itself. Specific, verifiable numbers tied to the rubric, like exactly how many students are served now and how many more this grant would reach, give a reviewer something concrete to actually score.',
  },
  {
    category: 'Writing a competitive grant',
    scenario:
      "A small manufacturing business submits a strong grant narrative but misses the stated page limit by two pages and skips one required attachment.",
    question: "What's the most likely outcome?",
    choices: [
      'The content will be judged on its merits regardless of the format issues',
      'The application could be disqualified on format alone, before a reviewer evaluates the content at all',
      'Page limits are only suggestions, not requirements',
    ],
    correct: 1,
    explain:
      'A meaningful share of grant applications get disqualified purely on format, exceeded page limits, missing attachments, wrong file type, before a reviewer ever reads the content. Following the format instructions exactly matters as much as the narrative itself.',
  },
  {
    category: 'Writing a competitive grant',
    scenario:
      'An urban farm applies for a grant with a published scoring rubric covering four specific criteria, but writes one long, flowing narrative that touches on all four without clearly separating them.',
    question: 'How should the narrative be structured instead?',
    choices: [
      'Exactly as written, a flowing narrative reads better than a structured one',
      'Addressed directly against each rubric criterion, in the order the rubric lists them, so a reviewer can score each one without hunting for it',
      'As a single sentence summarizing the whole farm',
    ],
    correct: 1,
    explain:
      "When a rubric exists, reviewers are scoring against it item by item. Writing directly to each criterion, in order, gives a reviewer credit for points a buried, unstructured narrative would otherwise cost the applicant.",
  },
  {
    category: 'Writing a competitive grant',
    scenario:
      "A new cleaning service with six months of operating history applies for a grant that emphasizes 'demonstrated capability to execute,' and the owner worries she has no track record to point to.",
    question: "What's the strongest move available to her?",
    choices: [
      'Skip that section since she has no history to cite',
      'Point to whatever short track record she does have, client retention, completed contracts, even a small one, since a reviewer needs evidence she can execute, not just need',
      'Exaggerate her history to appear more established',
    ],
    correct: 1,
    explain:
      'Plenty of applicants demonstrate real need; fewer demonstrate they can actually execute the plan. Even a short track record, if specific and real, gives a reviewer something concrete to point to, which matters more than how long the business has existed.',
  },
  {
    category: 'Writing a competitive grant',
    scenario:
      "A grant budget lists $6,000 for 'equipment' as a single line item, with no further explanation anywhere in the narrative.",
    question: "What's the problem with that budget line?",
    choices: [
      'There is no problem, budgets do not need to match the narrative',
      'A number with no explanation reads as unjustified to a reviewer; every line item should be explained somewhere in the narrative',
      'The number itself is too small to require explanation',
    ],
    correct: 1,
    explain:
      "Every line item in a grant budget should be explained somewhere in the narrative. A reviewer who sees a dollar figure with no corresponding explanation treats it as unjustified, regardless of how reasonable the number actually is.",
  },
  {
    category: 'What sinks an application',
    scenario:
      "A juice bar's loan application states the use of funds as simply 'working capital' for a $15,000 request.",
    question: "Why is this likely to slow the application down?",
    choices: [
      '"Working capital" is the most specific and preferred phrasing a lender wants to see',
      '"Working capital" tells a reviewer nothing concrete about what the money actually does, inviting a follow-up question at best',
      'This phrasing automatically disqualifies the application',
    ],
    correct: 1,
    explain:
      '"Working capital" is vague enough that a reviewer has to guess what it actually buys. A specific answer, naming the equipment, inventory, or expense and the dollar amount, tells them exactly what the money does and why it should pay for itself.',
  },
  {
    category: 'What sinks an application',
    scenario:
      'A moving company submits financials that do not match between two documents in the same application, a discrepancy the owner knows is just a typo.',
    question: 'How will a reviewer most likely treat that mismatch?',
    choices: [
      'They will assume it is a harmless typo and move on without asking',
      'They will likely have to guess which number is correct, and will tend to assume the less favorable version until it is clarified',
      'Mismatched financials are never actually checked by reviewers',
    ],
    correct: 1,
    explain:
      "A reviewer who has to guess at inconsistent numbers will generally assume the worst version of the guess. It is worth catching and explaining a discrepancy upfront rather than leaving it for a reviewer to flag.",
  },
  {
    category: 'What sinks an application',
    scenario:
      "A pressure-washing business applies to exactly one CDFI, gets declined, and the owner concludes she is simply not fundable anywhere.",
    question: "Is that conclusion justified?",
    choices: [
      'Yes, one decline reliably predicts the outcome everywhere else',
      'Not necessarily, eligibility criteria and risk appetite vary widely between programs; a decline from one CDFI says little about her odds with another',
      'Only CDFIs decline businesses; banks never would',
    ],
    correct: 1,
    explain:
      'Eligibility criteria and risk appetite genuinely vary between lenders and programs. A decline from one CDFI is not a reliable signal about every other program, applying to exactly one lender and stopping there is one of the more common, avoidable mistakes.',
  },
  {
    category: 'What sinks an application',
    scenario:
      'A loan officer emails a flower shop owner asking a follow-up question about a seasonal dip in revenue. The owner assumes the follow-up means she is about to be declined and does not respond.',
    question: 'Is that assumption correct?',
    choices: [
      'Yes, a follow-up question almost always means a decline is coming',
      'No, a follow-up question is usually a chance to clarify the file, not a sign of failure, and not responding is a more common way applications actually stall',
      'Only if the question is about revenue specifically',
    ],
    correct: 1,
    explain:
      'A reviewer asking a follow-up question is giving the applicant a chance to fix or clarify the file, not failing them. Most applications involve at least one round of back and forth; not responding is one of the most common ways an otherwise fundable file stalls out.',
  },
  {
    category: 'What sinks an application',
    scenario:
      "A roofing contractor requests a loan amount sized to an optimistic growth projection rather than to what his current, documented cash flow can actually support.",
    question: "What's the risk in sizing the request this way?",
    choices: [
      'There is no risk, lenders size loans to future potential, not current numbers',
      "A loan sized against hope rather than actual cash flow is one of the fastest routes to a decline, since lenders underwrite to what the business currently demonstrates",
      'This approach only matters for loans over $1 million',
    ],
    correct: 1,
    explain:
      'Lenders underwrite primarily to demonstrated, current cash flow, not optimistic projections. Asking for more than the business can currently service based on hope for future growth is one of the most common reasons an otherwise reasonable request gets declined.',
  },
  {
    category: 'After funding',
    scenario:
      "A graphic design studio receives a loan explicitly earmarked for new computer equipment, then uses part of it to cover a slow month's rent instead, without telling the lender.",
    question: "What's the risk here?",
    choices: [
      'None, once the funds land they belong entirely to the business to use however it wants',
      'Many CDFI and SBA loans require use-of-funds discipline and can audit it; redirecting funds without telling the lender first is the real risk, not that plans changed',
      'This is only a problem if the rent payment is late',
    ],
    correct: 1,
    explain:
      'Use-of-funds discipline is often a real condition of the loan. Plans can genuinely change, but the move that protects the business is calling the lender before redirecting funds, not after, quietly repurposing financing can trigger exactly the kind of review nobody wants.',
  },
  {
    category: 'After funding',
    scenario:
      "A dry cleaning business received a grant requiring quarterly reporting on jobs created, and the owner skips two reporting deadlines because business has been busy.",
    question: "What's the likely consequence?",
    choices: [
      'None, reporting deadlines are rarely enforced',
      'Missing reporting requirements can affect standing for future funding from that same source, even if the money itself was spent correctly',
      'The grant automatically converts into a loan if reporting is missed',
    ],
    correct: 1,
    explain:
      'Many grants and some loan programs require periodic updates on outcomes. Missing those deadlines can hurt standing for future funding from the same source, independent of whether the money was actually spent exactly as planned.',
  },
  {
    category: 'After funding',
    scenario:
      "A single-member LLC bakery owner starts depositing loan proceeds into her personal checking account alongside her paycheck from a part-time job, planning to sort it out at tax time.",
    question: "What's the risk in doing this?",
    choices: [
      'None, it is all her money either way',
      "Commingling business and personal funds can weaken the liability protection an LLC is supposed to provide, on top of making her own bookkeeping harder",
      'This is only a risk for corporations, not LLCs',
    ],
    correct: 1,
    explain:
      'Courts can disregard an LLC\u2019s liability protection when personal and business funds are mixed carelessly. Keeping them separate matters for real legal reasons, not just tidier bookkeeping, and it applies to LLCs just as much as corporations.',
  },
  {
    category: 'After funding',
    scenario:
      'A landscaping company makes every loan payment on time for 18 months, then applies for a second, larger loan to buy another truck.',
    question: 'What does that repayment history mean for the second application?',
    choices: [
      'Nothing, every loan application starts from zero regardless of prior history',
      "A clean, on-time repayment history is typically the single biggest factor in qualifying for a larger amount or better terms next time",
      'It only matters if the first loan was from the same exact lender',
    ],
    correct: 1,
    explain:
      "A clean repayment history is the most direct evidence of creditworthiness a lender has. It carries more weight than almost anything else on a follow-up application, and a loan officer who has watched the business repay reliably is often an advocate internally on the next one.",
  },
  {
    category: 'After funding',
    scenario:
      'An auto detailing shop treats its first CDFI loan as a one-time transaction and never speaks to the loan officer again after the final payment clears.',
    question: 'What opportunity does this likely leave on the table?',
    choices: [
      'None, the relationship ends the moment the loan is repaid',
      'A loan officer who watched the repayment go well is often more likely to advocate for the business internally or point toward a program the owner would not have found alone',
      'Lenders are prohibited from maintaining contact after a loan closes',
    ],
    correct: 1,
    explain:
      'Treating the lender relationship as ongoing rather than purely transactional pays off. A loan officer who has seen reliable repayment is more likely to advocate internally on a future application or flag a program the owner would not have otherwise found.',
  },
  {
    category: 'Funding strategy and timing',
    scenario:
      "A new food cart business with three months of operating history applies for a $40,000 loan to open a second cart immediately, before the first one has shown a full season of numbers.",
    question: "What's the most realistic read on timing here?",
    choices: [
      'Timing has no bearing on fundability, only the dollar amount matters',
      'A lender is likely to want to see more operating history and at least one full season before underwriting a large expansion loan on a three-month-old business',
      'Three months is already more than enough history for any loan size',
    ],
    correct: 1,
    explain:
      "A lender evaluating a large expansion ask on a very new business is weighing a thin track record against a sizeable request. Waiting for more operating history, or sizing the ask to match what is actually demonstrated so far, is often the more realistic path.",
  },
  {
    category: 'Funding strategy and timing',
    scenario:
      "A cleaning service owner is asked how much funding she needs and says '$25,000, give or take,' without having priced out the actual equipment and supplies she plans to buy.",
    question: 'What should she do before submitting the application?',
    choices: [
      'Submit the vague figure, reviewers prefer round numbers',
      'Get real quotes or estimates first, then request a specific number tied to what she actually priced out',
      'Round up significantly to leave herself a cushion',
    ],
    correct: 1,
    explain:
      "A specific number tied to real quotes signals she's already done the work of pricing the request out. A vague, unpriced figure invites exactly the kind of follow-up question that slows an application down.",
  },
  {
    category: 'Funding strategy and timing',
    scenario:
      'A small accounting firm is approved for $30,000 but realizes mid-application that it only actually needs $18,000 for the planned software and equipment upgrade.',
    question: 'What should she do with the extra approved amount?',
    choices: [
      'Take the full $30,000 anyway since it was already approved',
      'Request the amount be resized to $18,000, what the actual plan requires',
      'Take the extra $12,000 and figure out a use for it later',
    ],
    correct: 1,
    explain:
      "Borrowing more than the stated plan requires creates an unexplained gap a reviewer may ask about, and it means paying interest on money with no specific purpose. Resizing the request to match the actual documented need is the more defensible move.",
  },
  {
    category: 'Funding strategy and timing',
    scenario:
      'An event planning business wants to apply to five different lenders simultaneously for the same $20,000 need, without telling any of them about the others.',
    question: "What's the better approach?",
    choices: [
      'Applying to all five at once in secret maximizes the chance of approval',
      'Applying to a reasonable handful of genuinely fitting programs and being upfront about shopping around is normal and does not need to be hidden',
      'Applying to exactly one lender is always the safest approach',
    ],
    correct: 1,
    explain:
      'Comparing a few genuinely well-fitting programs is a normal and reasonable part of financing a business, and most lenders expect it. It does not need to be concealed, what actually sinks applications is applying to only one lender and stopping, not shopping around.',
  },
  {
    category: 'Funding strategy and timing',
    scenario:
      'A home-based candle business wants to apply for financing before it has a dedicated business bank account or any separation between business and personal expenses.',
    question: "What should happen first?",
    choices: [
      'Apply immediately, account setup can happen after funding',
      'Set up a dedicated business bank account and start separating expenses before applying, since a reviewer will want to see clean, separate financials',
      'Business bank accounts are only required for LLCs and corporations',
    ],
    correct: 1,
    explain:
      "A reviewer evaluating financials wants to see a clean, separate picture of the business's actual income and expenses. Mixed personal and business transactions make that picture harder to read and can itself be read as a readiness gap, worth fixing before applying.",
  },
];

export default CASE_STUDIES;
