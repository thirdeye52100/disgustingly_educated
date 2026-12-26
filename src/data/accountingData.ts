import type { AccountingModule } from '../types';

export const ACCOUNTING_MODULES: AccountingModule[] = [
  {
    id: 'acct-m1',
    number: 1,
    title: 'Module 1: Double-Entry Mechanics, Debits/Credits & Normal Balances',
    grcBridge: 'SOX Bridge: Unbalanced or top-side manual journal entries bypass standard ERP sub-ledger controls (PCAOB AS 2401 fraud risk test).',
    overview:
      'Refreshes Accounting Equation invariants (A = L + E), DEALER / DEAD-CLIC normal balances, trial balance verification, and Unearned Revenue reclassifications.',
    sections: [
      {
        heading: '1. The DEALER Normal Balance Framework',
        body: 'Forget "debit means increase." Debits sit on the LEFT of the T-account; Credits sit on the RIGHT. Remember DEALER: Dividends/Draws, Expenses, and Assets carry DEBIT normal balances (increased by debits). Liabilities, Equity (Retained Earnings / Common Stock), and Revenue carry CREDIT normal balances (increased by credits).',
        formulaOrRule: 'Assets = Liabilities + Equity + (Revenues − Expenses − Draws)',
      },
      {
        heading: '2. Contra-Accounts & Unearned Revenue Liability Mechanics',
        body: 'Contra-Assets (Accumulated Depreciation, Allowance for Doubtful Accounts) carry CREDIT normal balances, offsetting gross assets to show Net Carrying Value / Net Realizable Value. When a client pays cash up front before delivery, you do NOT earn revenue yet under ASC 606—you Debit Cash (Asset ↑) and Credit Unearned Revenue (Liability ↑). As performance obligations are satisfied over time, Debit Unearned Revenue (Liability ↓) and Credit Service Revenue (Revenue ↑).',
      },
    ],
    ledgerChallenge: {
      scenario:
        'On Dec 1, a client wired $6,000 up front for a 3-month GRC advisory retainer (recorded to Unearned Revenue). Construct the balanced Dec 31 adjusting journal entry recognizing one month of earned service.',
      availableAccounts: [
        'Cash',
        'Accounts Receivable',
        'Unearned Revenue',
        'Service Revenue',
        'Prepaid Advisory Expense',
        'Retained Earnings',
      ],
      expectedLines: [
        { account: 'Unearned Revenue', side: 'debit', amount: 2000 },
        { account: 'Service Revenue', side: 'credit', amount: 2000 },
      ],
      explanation:
        'One month ($6,000 ÷ 3 = $2,000) has been earned by Dec 31. Debiting Unearned Revenue reduces the liability by $2,000, and crediting Service Revenue recognizes $2,000 on the Income Statement.',
    },
    quiz: [
      {
        id: 'q-acct-m1-1',
        prompt:
          'A client prepays $6,000 on Dec 1 for a 3-month advisory retainer. What is the adjusting entry on Dec 31?',
        options: [
          'Debit Unearned Revenue $2,000; Credit Service Revenue $2,000',
          'Debit Cash $2,000; Credit Unearned Revenue $2,000',
          'Debit Service Revenue $2,000; Credit Accounts Receivable $2,000',
          'Debit Accounts Receivable $6,000; Credit Cash $6,000',
        ],
        answerIndex: 0,
        explanation:
          'Cash moved on Dec 1; on Dec 31 we reclassify 1/3 ($2,000) out of Unearned Revenue liability (Debit) into earned Service Revenue (Credit).',
        topicTag: 'Accounting M1: Unearned Revenue',
      },
      {
        id: 'q-acct-m1-2',
        prompt:
          'Which pair of accounts BOTH carry normal CREDIT balances?',
        options: [
          'Cash and Prepaid Insurance',
          'Accumulated Depreciation and Unearned Revenue',
          'Cost of Goods Sold and Equipment',
          'Owner Draws and Accounts Payable',
        ],
        answerIndex: 1,
        explanation:
          'Accumulated Depreciation is a contra-asset (credit normal balance) and Unearned Revenue is a liability (credit normal balance).',
        topicTag: 'Accounting M1: Normal Balances',
      },
      {
        id: 'q-acct-m1-3',
        prompt:
          'If a Trial Balance shows Total Debits = $148,500 and Total Credits = $148,500, which error could STILL exist undetected?',
        options: [
          'Posting a $500 debit with no credit at all',
          'Posting both a $4,000 Debit and $4,000 Credit, but debiting Equipment instead of Repair Expense (capitalization error)',
          'Adding the debit column wrong by $1,000',
          'Entering $900 debit and $90 credit',
        ],
        answerIndex: 1,
        explanation:
          'A balanced Trial Balance proves debits equal credits mathematically, not that the correct accounts were selected (misclassification or omitted whole transactions still balance).',
        topicTag: 'Accounting M1: Trial Balance Limits',
      },
    ],
    tutorKnowledge: [
      {
        keywords: ['dealer', 'normal', 'debit', 'credit'],
        guidance: '',
        response:
          'Use DEALER: [D]ividends/Draws, [E]xpenses, [A]ssets increase with a DEBIT. [L]iabilities, [E]quity, [R]evenue increase with a CREDIT. Ask first: "What type of account is this, and is it going up or down?"',
      } as never,
    ].map(() => ({
      keywords: ['dealer', 'normal', 'debit', 'credit', 'unearned', 'contra'],
      response:
        'Use DEALER: Dividends/Draws, Expenses, and Assets have DEBIT normal balances. Liabilities (including Unearned Revenue!), Equity, Revenue, and Contra-Assets (Accumulated Depreciation) have CREDIT normal balances. Always verify Total Debits == Total Credits before posting.',
    })),
  },
  {
    id: 'acct-m2',
    number: 2,
    title: 'Module 2: Accruals, Deferrals & Working Capital Ratios',
    grcBridge: 'SOX Bridge: Period-end cutoff controls prevent shifting December expenses into January or pulling January sales into Q4.',
    overview:
      'Masters accrual-basis revenue/matching rules, accrued wages/interest vs. prepaid deferrals, and Liquidity / Working Capital diagnostics (Current Ratio, Quick Ratio, Cash Conversion Cycle).',
    sections: [
      {
        heading: '1. Accruals (Action First, Cash Later) vs. Deferrals (Cash First, Action Later)',
        body: 'Every adjusting entry touches ONE Income Statement account (Revenue or Expense) and ONE Balance Sheet account (Asset or Liability)—and NEVER touches Cash! Accruals record revenue earned or expense incurred before cash moves (e.g., Dec 28–31 unpaid employee wages: Debit Wage Expense, Credit Wages Payable). Deferrals allocate cash that already moved earlier (e.g., expiring Prepaid Insurance: Debit Insurance Expense, Credit Prepaid Insurance).',
        formulaOrRule: 'Golden Rule of Adjusting Entries: Cash is NEVER debited or credited in a period-end adjusting entry.',
      },
      {
        heading: '2. Working Capital & Liquidity Ratios',
        body: 'Net Working Capital = Current Assets − Current Liabilities. Current Ratio = Current Assets ÷ Current Liabilities. Quick (Acid-Test) Ratio = (Cash + Marketable Securities + Net Accounts Receivable) ÷ Current Liabilities—stripping out Inventory and Prepaids because they cannot instantly pay Friday’s payroll.',
        formulaOrRule: 'Quick Ratio = (Cash + Short-Term Investments + Net AR) / Current Liabilities',
      },
    ],
    ledgerChallenge: {
      scenario:
        'Employees worked Monday–Thursday (Dec 28–31), earning $3,400 in wages that will not be paid until the Jan 4 payroll run. Build the Dec 31 year-end accrual entry.',
      availableAccounts: [
        'Cash',
        'Wages Expense',
        'Wages Payable',
        'Prepaid Wages',
        'Retained Earnings',
      ],
      expectedLines: [
        { account: 'Wages Expense', side: 'debit', amount: 3400 },
        { account: 'Wages Payable', side: 'credit', amount: 3400 },
      ],
      explanation:
        'Under the Matching Principle, December labor cost belongs in December’s Income Statement (Debit Wages Expense $3,400) paired with a current liability (Credit Wages Payable $3,400). Cash is untouched until Jan 4.',
    },
    quiz: [
      {
        id: 'q-acct-m2-1',
        prompt:
          'Which account NEVER appears in a standard period-end accrual or deferral adjusting entry?',
        options: ['Cash', 'Prepaid Rent', 'Interest Payable', 'Depreciation Expense'],
        answerIndex: 0,
        explanation:
          'Adjusting entries true up non-cash accruals and deferrals at period close; actual cash receipts/disbursements are transactional entries.',
        topicTag: 'Accounting M2: Adjusting Entries',
      },
      {
        id: 'q-acct-m2-2',
        prompt:
          'A company has Cash $30k, Accounts Receivable $50k, Inventory $90k, Prepaid Rent $10k, and Current Liabilities $80k. What are its Current Ratio and Quick Ratio?',
        options: [
          'Current = 2.25x; Quick = 1.00x',
          'Current = 1.00x; Quick = 2.25x',
          'Current = 2.12x; Quick = 2.12x',
          'Current = 0.44x; Quick = 1.50x',
        ],
        answerIndex: 0,
        explanation:
          'Current Assets = 30+50+90+10 = $180k -> 180/80 = 2.25x. Quick Assets exclude Inventory ($90k) and Prepaids ($10k) -> (30+50)/80 = 1.00x.',
        topicTag: 'Accounting M2: Working Capital Ratios',
      },
      {
        id: 'q-acct-m2-3',
        prompt:
          'Failing to record accrued December utility expense of $4,500 at year-end causes which financial statement distortion?',
        options: [
          'Assets overstated and Liabilities overstated',
          'Expenses understated, Net Income overstated, and Liabilities understated',
          'Net Income understated and Cash overstated',
          'No impact on Net Income',
        ],
        answerIndex: 1,
        explanation:
          'Omitting an accrued expense leaves Expenses too low (overstating Net Income and Retained Earnings) and omits Utilities Payable (understating Liabilities).',
        topicTag: 'Accounting M2: Error Analysis',
      },
    ],
    tutorKnowledge: [
      {
        keywords: ['quick', 'current', 'ratio', 'inventory', 'liquidity'],
        response:
          'Notice why apparel or retail companies can show a healthy 2.2x Current Ratio and still go bankrupt: if 70% of Current Assets is slow-moving Inventory, the Quick Ratio ((Cash + Marketable Sec + Net AR) / CL) reveals whether liquid cash/receivables actually cover short-term debt.',
      },
      {
        keywords: ['accrual', 'deferral', 'cash', 'adjusting'],
        response:
          'Sanity-check every adjusting entry with two rules: (1) One leg hits Balance Sheet, one leg hits Income Statement. (2) NEITHER leg is Cash.',
      },
    ],
  },
  {
    id: 'acct-m3',
    number: 3,
    title: 'Module 3: Internal Controls, Reconciliations & Audit Trails (SOX Bridge)',
    grcBridge: 'Direct Accounting <-> GRC Crossover: Three-Way Match, Bank Reconciliations, and COSO / SOX 404 ICFR.',
    overview:
      'Connects bank reconciliation mechanics (Deposits in Transit, Outstanding Checks, NSF/fees) to Three-Way Match procurement controls and ITGC audit trails.',
    sections: [
      {
        heading: '1. Two-Sided Bank Reconciliation Mechanics',
        body: 'Reconcile BOTH sides to True Cash: (A) Bank Statement Balance + Deposits in Transit − Outstanding Checks ± Bank Errors = True Cash. (B) Book (GL) Balance + Interest/EFT Collections − Bank Service Fees − NSF Bounced Customer Checks ± Book Errors = True Cash. CRITICAL: Only items on the BOOK side require journal entries on your General Ledger!',
        formulaOrRule: 'Only Book-Side adjustments (Interest, Bank Fees, NSF Checks, Book Errors) generate GL journal entries!',
      },
      {
        heading: '2. Three-Way Match & Financial Assertions (PCAOB / SOX)',
        body: 'Before Accounts Payable releases cash to a vendor, automated ERP controls perform a Three-Way Match across: (1) Approved Purchase Order (quantity & agreed price), (2) Warehouse Receiving Report / Service Acceptance (proof goods actually arrived), and (3) Vendor Invoice. Separating Purchasing, Receiving, and AP Disbursement prevents phantom-vendor embezzlement.',
      },
    ],
    ledgerChallenge: {
      scenario:
        'During month-end bank reconciliation, you see $800 Deposit in Transit, $1,200 Outstanding Checks, a $45 monthly bank wire fee, and a $600 customer check returned NSF (Non-Sufficient Funds). Record the combined or NSF book adjustment for the $600 bounced customer check.',
      availableAccounts: [
        'Cash',
        'Accounts Receivable',
        'Bad Debt Expense',
        'Deposits in Transit',
        'Accounts Payable',
      ],
      expectedLines: [
        { account: 'Accounts Receivable', side: 'debit', amount: 600 },
        { account: 'Cash', side: 'credit', amount: 600 },
      ],
      explanation:
        'Deposits in Transit and Outstanding Checks already sit on the books—no journal entry! An NSF customer check reverses the prior cash receipt: Credit Cash $600 and reinstate the claim against the customer by Debiting Accounts Receivable $600.',
    },
    quiz: [
      {
        id: 'q-acct-m3-1',
        prompt:
          'On a month-end bank reconciliation, which item requires recording an adjusting journal entry in the company’s General Ledger?',
        options: [
          'Deposits in transit of $12,400',
          'Outstanding checks of $8,900',
          'A customer’s $950 NSF check and $35 bank wire service charge shown on the bank statement',
          'A bank encoding error that the bank is correcting on another customer’s account',
        ],
        answerIndex: 2,
        explanation:
          'The GL does not yet reflect bank statement deductions like NSF checks and bank fees; Deposits in Transit and Outstanding Checks were already recorded on the GL when initiated.',
        topicTag: 'Accounting M3: Bank Reconciliation',
      },
      {
        id: 'q-acct-m3-2',
        prompt:
          'Which three independent artifacts are compared in an automated ERP Three-Way Match preventive control before paying a supplier?',
        options: [
          'Resume, W-2, and Offer Letter',
          'Approved Purchase Order, Receiving Report, and Vendor Invoice',
          'Balance Sheet, Income Statement, and Footnotes',
          'Bank Statement, Tax Return, and Articles of Organization',
        ],
        answerIndex: 1,
        explanation:
          'Matching PO (authorized terms) + Receiving Report (verified delivery) + Invoice (billed amount) prevents paying unauthorized, undelivered, or overbilled charges.',
        topicTag: 'Accounting M3: Three-Way Match (SOX)',
      },
      {
        id: 'q-acct-m3-3',
        prompt:
          'To be an effective Detective Internal Control under SOX 404, who MUST prepare and sign off on the monthly bank reconciliation?',
        options: [
              'The same cashier who opens mail, logs checks, and initiates outgoing wires',
              'Someone independent of cash handling, check signing, and invoice entry, with documented reviewer sign-off',
              'The vendor',
              'No sign-off timestamp is needed if the spreadsheet balances',
        ],
        answerIndex: 1,
        explanation:
          'If the person with custody/disbursement power also performs the reconciliation alone, they can plug reconciliation lines to conceal theft. Independent preparation + dated supervisor review are key audit attributes.',
        topicTag: 'Accounting M3: SOX Reconciliation Control',
      },
    ],
    tutorKnowledge: [
      {
        keywords: ['bank', 'reconciliation', 'transit', 'outstanding', 'nsf'],
        response:
          'Ask: "Who ALREADY knows about this item?" Your GL book already knows about Deposits in Transit and Outstanding Checks—the bank just hasn’t cleared them yet. Your GL does NOT yet know about bank fees, interest earned, or NSF bounced checks—so THOSE get journal entries!',
      },
      {
        keywords: ['three-way', 'match', 'sox', 'control'],
        response:
          'In GRC/SOX IT audits, ERP 3-Way Match is a star Automated Application Control (ITAC). Auditors test tolerances (e.g., system blocks payment if invoice exceeds PO by > 2% or $100) and test who has override permissions!',
      },
    ],
  },
  {
    id: 'acct-m4',
    number: 4,
    title: 'Module 4: Entity Taxation (LLC), Self-Employment Tax & Quarterly Estimates',
    grcBridge: 'Connects your Money archive lessons (LLC SE Tax, Marginal vs. Effective Brackets, W-2 + LLC Quarterly Safe Harbor, and 457(b) Strategy).',
    overview:
      'Demystifies pass-through single-member LLC taxation (Schedule C + Schedule SE 15.3% on 92.35% net profit), owner draws vs. deductible expenses, marginal vs. effective brackets, and IRS estimated tax safe harbors.',
    sections: [
      {
        heading: '1. Single-Member LLC Pass-Through & The 15.3% Self-Employment Tax',
        body: 'By default, a Single-Member LLC (disregarded entity) is taxed on Schedule C of Form 1040 based on NET PROFIT (Gross Revenue − Ordinary & Necessary Business Expenses)—regardless of whether you leave cash in the LLC checking account or transfer an Owner’s Draw! In addition to income tax, net LLC profit owes Self-Employment (SE) Tax (12.4% Social Security up to the annual wage base + 2.9% Medicare = 15.3%) applied to 92.35% of net profit, with half of SE tax deductible above-the-line.',
        formulaOrRule: 'SE Taxable Base = Net Schedule C Profit × 0.9235; SE Tax ≈ Base × 15.3% (subject to SS wage cap)',
      },
      {
        heading: '2. W-2 Paycheck + LLC Side Profit: Quarterly Safe Harbors & Marginal Brackets',
        body: 'Marginal tax brackets are progressive buckets—earning more NEVER lowers total take-home pay because only the dollars inside the next bracket are taxed at the higher rate (Effective Rate = Total Tax ÷ Total Income). When you earn BOTH a W-2 salary (say at a university with access to a 457(b) plan!) and side LLC profit (like YCH Cosmetics or Top Notch Cleaning), you avoid IRS underpayment penalties via either quarterly Form 1040-ES payments (Apr 15, Jun 15, Sep 15, Jan 15) OR increasing W-2 Form W-4 withholding to hit the Safe Harbor (100% of prior-year total tax, or 110% if AGI > $150,000, or 90% of current-year tax).',
      },
    ],
    ledgerChallenge: {
      scenario:
        'The sole owner of a disregarded-entity LLC transfers $1,500 from the LLC business checking account to her personal checking account as an Owner’s Draw. Record the LLC book entry (watch out: is an owner draw a deductible expense?).',
      availableAccounts: [
        'Owner’s Draw (Equity)',
        'Salary Expense',
        'Cash',
        'Service Revenue',
        'Taxes Payable',
      ],
      expectedLines: [
        { account: 'Owner’s Draw (Equity)', side: 'debit', amount: 1500 },
        { account: 'Cash', side: 'credit', amount: 1500 },
      ],
      explanation:
        'In a single-member LLC (not taxed as an S-Corp/C-Corp), the owner is not a W-2 employee of her own disregarded LLC. An Owner’s Draw reduces Equity (Debit Owner’s Draw) and Cash (Credit Cash)—it does NOT reduce Schedule C taxable profit!',
    },
    quiz: [
      {
        id: 'q-acct-m4-1',
        prompt:
          'Your single-member LLC (default tax treatment) earns $30,000 revenue, incurs $10,000 deductible business expenses, and you transfer only $5,000 out as an owner draw while leaving $15,000 in the LLC bank account. What amount is subject to Schedule C income & self-employment tax?',
        options: [
          'Only the $5,000 owner draw transferred to personal checking',
          'The full $20,000 net profit ($30,000 − $10,000), regardless of draws',
          '$0 until the LLC dissolves',
          '$30,000 gross revenue without deducting expenses',
        ],
        answerIndex: 1,
        explanation:
          'Pass-through LLCs are taxed on net business profit ($20,000) in the year earned; owner draws are non-deductible equity distributions.',
        topicTag: 'Accounting M4: LLC Pass-Through Tax',
      },
      {
        id: 'q-acct-m4-2',
        prompt:
          'Why does a pay raise crossing from the 22% federal bracket into the 24% federal bracket NEVER reduce your overall after-tax take-home pay from tax rates alone?',
        options: [
          'Because the IRS waives taxes for the first year of a raise',
          'Because only the incremental dollars above the 24% threshold are taxed at 24%; all lower-bracket dollars remain taxed at 10%, 12%, and 22%',
          'Because effective tax rate is always higher than marginal tax rate',
          'Because W-2 wages are exempt from progressive brackets',
        ],
        answerIndex: 1,
        explanation:
          'Progressive marginal brackets apply only to income inside each slice, keeping effective tax rate strictly below your top marginal rate.',
        topicTag: 'Accounting M4: Marginal vs Effective Tax',
      },
      {
        id: 'q-acct-m4-3',
        prompt:
          'What standout feature distinguishes a governmental/university 457(b) retirement plan from a standard 401(k) or 403(b) if you leave the employer before age 59½?',
        options: [
          'Contributions are limited to $500 a year',
          'Governmental 457(b) withdrawals after separation from service are NOT subject to the 10% early-withdrawal penalty (only ordinary income tax)',
          '457(b) investments cannot hold index funds',
          'It eliminates Social Security',
        ],
        answerIndex: 1,
        explanation:
          'Unlike 401(k)/403(b) plans, governmental 457(b) plans carry no 10% early distribution penalty upon separation from the employer at any age (and have a separate annual deferral limit from 403(b)/401(k) plans!).',
        topicTag: 'Accounting M4: 457(b) Strategy',
      },
    ],
    tutorKnowledge: [
      {
        keywords: ['llc', 'draw', 'self-employment', 'schedule c', 'se tax'],
        response:
          'Key LLC trap to avoid: Moving cash to your personal account (Owner’s Draw) is NOT a business expense, and leaving cash inside the LLC account does NOT shield it from tax! Schedule C taxes Net Profit (Revenue − Business Expenses), and Schedule SE applies 15.3% to (Net Profit × 92.35%).',
      },
      {
        keywords: ['quarterly', 'safe harbor', '1040-es', 'w-4'],
        response:
          'Pro-tip when you have a W-2 day job plus an LLC: W-2 withholding is treated by the IRS as paid evenly across all 4 quarters—even if you bump up your W-4 extra withholding later in the year—whereas 1040-ES payments are tracked by exact quarter due dates (Apr 15, Jun 15, Sep 15, Jan 15)!',
      },
    ],
  },
];
