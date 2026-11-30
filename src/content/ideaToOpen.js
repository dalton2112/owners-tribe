// Idea to Open, the Start course: everything shown on /courses/start.
// Every module has the same shape, so a new module is one more entry in MODULES.
// tool kinds: workbook, cheat (cheat sheet), pdf (other handouts), excel (spreadsheets), calc (the runway calculator mock-up).
import m1WorkbookCover from '@/assets/course/m1-workbook-cover.webp';
import m1Scorecard from '@/assets/course/m1-scorecard.webp';
import m1CheatSheet from '@/assets/course/m1-cheat-sheet.webp';
import m2WorkbookCover from '@/assets/course/m2-workbook-cover.webp';
import m2KeepChangeKill from '@/assets/course/m2-keep-change-kill.webp';
import m2InterviewScript from '@/assets/course/m2-interview-script.webp';
import m2CheatSheet from '@/assets/course/m2-cheat-sheet.webp';
import m3Workbook from '@/assets/course/m3-workbook.webp';
import m3OfferOnePager from '@/assets/course/m3-offer-one-pager.webp';
import m3PresaleLoi from '@/assets/course/m3-presale-loi.webp';
import m3CheatSheet from '@/assets/course/m3-cheat-sheet.webp';
import m4Workbook from '@/assets/course/m4-workbook.webp';
import m4CheatSheet from '@/assets/course/m4-cheat-sheet.webp';
import m5Workbook from '@/assets/course/m5-workbook.webp';
import m5EinWalkthrough from '@/assets/course/m5-ein-walkthrough.webp';
import m5OperatingAgreement from '@/assets/course/m5-operating-agreement.webp';
import m5CheatSheet from '@/assets/course/m5-cheat-sheet.webp';
import m6Workbook from '@/assets/course/m6-workbook.webp';
import m6CheatSheet from '@/assets/course/m6-cheat-sheet.webp';
import m7Workbook from '@/assets/course/m7-workbook.webp';
import m7CheatSheet from '@/assets/course/m7-cheat-sheet.webp';
import m8Workbook from '@/assets/course/m8-workbook.webp';
import m8ReviewTemplates from '@/assets/course/m8-review-templates.webp';
import m8CheatSheet from '@/assets/course/m8-cheat-sheet.webp';
import m9Workbook from '@/assets/course/m9-workbook.webp';
import m9OutreachScripts from '@/assets/course/m9-outreach-scripts.webp';
import m9CheatSheet from '@/assets/course/m9-cheat-sheet.webp';
import m10Workbook from '@/assets/course/m10-workbook.webp';
import m10GraduationChecklist from '@/assets/course/m10-graduation-checklist.webp';
import m10CheatSheet from '@/assets/course/m10-cheat-sheet.webp';
import m11Workbook from '@/assets/course/m11-workbook.webp';
import m11MonthlyReview from '@/assets/course/m11-monthly-review.webp';
import m11CheatSheet from '@/assets/course/m11-cheat-sheet.webp';

export const TOTAL_MODULES = 10;
export const BONUS_MODULES = 1;

export const COVERS = [
  { src: m1WorkbookCover, alt: 'Cover of the Module 1 workbook: Founder Readiness and Picking the Idea' },
  { src: m2WorkbookCover, alt: 'Cover of the Module 2 workbook: Validate with Real Customers' }
];

export const FIT = [
  'You have a business idea, or a few, and want to pick the right one',
  'You want proof that real customers will pay before you spend money',
  'You want to know how long your savings can carry you before you leave a job',
  'You can give about ten focused hours a week, even while working'
];

const cheat = (n, img) => ({ kind: 'cheat', title: 'Cheat Sheet', text: 'Key words, formulas, and quick rules on one or two pages.', img, alt: `The first page of the Module ${n} cheat sheet` });

export const MODULES = [
  {
    number: 1, title: 'Founder Readiness and Picking the Idea', length: '2 to 3 hours',
    summary: 'You finish with one scored idea, your runway in months, and your commitments in writing.',
    steps: [
      { title: 'Your why and your edge', text: 'What’s pushing you, what success looks like, and what you bring.', time: '25 min' },
      { title: 'Idea brain dump', text: 'Every idea you’re seriously considering, up to five.', time: '20 min' },
      { title: 'Idea scorecard', text: 'Seven questions scored 1 to 5, so ideas compete on numbers.', time: '30 min' },
      { title: 'Your runway', text: 'How many months your savings can cover your must-pay bills.', time: '30 min' },
      { title: 'Time and money commitments', text: 'Your hours, cash limit, and decision date, set while you’re calm.', time: '15 min' },
      { title: 'Your one-sentence business', text: 'I help [who] solve [problem] by [how].', time: '15 min' },
      { title: 'Sign and submit', text: 'Your commitment in writing, then upload your workbook.', time: '10 min' }
    ],
    rule: 'Don’t form, buy, or announce anything yet. This week is about picking the right idea and knowing your limits before money is on the line.',
    tip: { title: 'Three business tests', lines: ['A stranger pays you.', 'Again and again.', 'At a profit.'] },
    tools: [
      { kind: 'workbook', title: 'Module 1 Workbook', text: 'A fillable PDF. The idea scorecard and runway totals add up for you.', img: m1Scorecard, alt: 'The idea scorecard page from the Module 1 workbook' },
      { kind: 'calc', title: 'Runway Calculator', text: 'An Excel sheet that shows how many months you can go before the business pays you.' },
      cheat(1, m1CheatSheet)
    ]
  },
  {
    number: 2, title: 'Validate with Real Customers', length: '4 to 6 hours, mostly on the phone',
    summary: 'You finish with ten real conversations logged, three to five competitors scanned, and a keep, change, or kill decision on your idea.',
    steps: [
      { title: 'Your first customer', text: 'One specific kind of person you could pick out of a crowd.', time: '20 min' },
      { title: 'Your list of 25 and your ask message', text: 'Reach out to 25 to 30 people to land 10 conversations.', time: '45 min' },
      { title: 'Interview prep', text: 'A 15-minute script that keeps the talk on their life, not your idea.', time: '15 min' },
      { title: 'Interview log', text: 'At least 10 conversations, each logged within 10 minutes of the call.', time: '3 to 4 hours' },
      { title: 'Competitor scan', text: 'Three to five competitors: price, promise, reviews, and the gap.', time: '45 min' },
      { title: 'Keep, change, or kill', text: 'Count the signals against a bar that’s set before you count.', time: '20 min' },
      { title: 'Sign and submit', text: 'Check every box, sign, and upload your workbook.', time: '10 min' }
    ],
    rule: 'Talk about their life, not your idea. Nothing gets built, bought, or sold yet. This week is about evidence that strangers have the problem and already spend money on it.',
    tip: { title: 'Never ask, always ask', never: ['Would you buy this?', 'Do you like my idea?', 'How much would you pay?'], always: ['Tell me about the last time.', 'What do you use today?', 'What does that cost you?'] },
    tools: [
      { kind: 'workbook', title: 'Module 2 Workbook', text: 'A fillable PDF, from your first customer to your keep, change, or kill decision.', img: m2KeepChangeKill, alt: 'The keep, change, or kill page from the Module 2 workbook' },
      { kind: 'pdf', title: 'Interview Script', text: 'A one-page, 15-minute script to keep beside you on every call.', img: m2InterviewScript, alt: 'The Module 2 customer interview script' },
      cheat(2, m2CheatSheet)
    ]
  },
  {
    number: 3, title: 'Build the Offer and Price It', length: '3 to 4 hours, plus your first pre-sale ask',
    summary: 'You finish with a written offer, a price built up from your real costs, the number of sales you need each month, and one real commitment from a customer.',
    steps: [
      { title: 'Who it’s for and the problem it solves', time: '25 min' },
      { title: 'What’s included, what’s not, and your terms', time: '25 min' },
      { title: 'What one sale costs you', time: '30 min' },
      { title: 'Your monthly overhead', time: '20 min' },
      { title: 'Build your price, then check the market', time: '30 min' },
      { title: 'Profit per sale and sales needed', time: '20 min' },
      { title: 'Your offer one-pager', time: '20 min' },
      { title: 'Your pre-sale: the ask and the tracker', time: '30 min + asks' },
      { title: 'Sign and submit', time: '10 min' }
    ],
    rule: 'Build the price up from your costs, not down from your competitors. Cost sets your floor, the value you deliver sets your ceiling, and competitors are only a reference point.',
    tip: { title: 'The margin trap', formula: 'Price = cost ÷ (1 − margin), not cost × (1 + margin)', example: '$600 at a 40% margin is $1,000, not $840' },
    tools: [
      { kind: 'workbook', title: 'Module 3 Workbook', text: 'Who it’s for, what’s included, your price, and your pre-sale, step by step.', img: m3Workbook, alt: 'The pricing page from the Module 3 workbook' },
      { kind: 'excel', title: 'Pricing Calculator', text: 'Builds your price from your costs and shows the sales you need each month.' },
      { kind: 'pdf', title: 'Offer One-Pager', text: 'A customer-facing page: what it is, who it’s for, what’s included, and the price.', img: m3OfferOnePager, alt: 'The Module 3 offer one-pager template' },
      { kind: 'pdf', title: 'Pre-Sale Letter of Intent', text: 'A simple template for getting your first real commitment in writing.', img: m3PresaleLoi, alt: 'The Module 3 pre-sale letter of intent template' },
      cheat(3, m3CheatSheet)
    ]
  },
  {
    number: 4, title: 'The One-Page Plan and the Money Map', length: '3 to 4 hours, plus two spreadsheets',
    summary: 'You finish with a one-page plan, a startup budget, a 12-month cash forecast, your break-even number, and a plan to pay for it.',
    steps: [
      { title: 'Your one-page plan', time: '40 min' },
      { title: 'Your startup budget', time: '45 min' },
      { title: 'Your 12-month cash forecast', time: '75 min' },
      { title: 'Your break-even number', time: '20 min' },
      { title: 'Paying for it: funding comparison and your mix', time: '30 min' },
      { title: 'Finish the plan, sign, and submit', time: '15 min' }
    ],
    rule: 'Plan in cash: money goes in the month it actually reaches your account, and out the month you actually pay it. Don’t average or smooth. If a month looks weird, let it look weird.',
    tip: { title: 'Break-even in one line', formula: 'Fixed monthly costs ÷ gross margin %', example: '$1,050 ÷ 70% = $1,500 a month in sales' },
    tools: [
      { kind: 'workbook', title: 'Module 4 Workbook', text: 'Your one-page plan, break-even, and funding mix, with a worked example.', img: m4Workbook, alt: 'The one-page plan from the Module 4 workbook' },
      { kind: 'excel', title: 'Startup Budget', text: 'Every one-time cost to open the doors, plus a reserve.' },
      { kind: 'excel', title: '12-Month Cash Forecast', text: 'Money in and out, month by month, so you see tight months coming.' },
      cheat(4, m4CheatSheet)
    ]
  },
  {
    number: 5, title: 'Form the LLC', length: '2 to 3 hours, plus state approval',
    summary: 'You finish with a filed LLC, a signed operating agreement, and a free EIN, with every state rule looked up from your own state’s site.',
    steps: [
      { title: 'What your LLC protects' },
      { title: 'Single-member or multi-member?' },
      { title: 'Clear your name' },
      { title: 'State filing finder' },
      { title: 'Registered agent, filing, and calendar' },
      { title: 'Operating agreement checklist' },
      { title: 'Get your EIN' },
      { title: 'LLC formation checklist and sign-off' }
    ],
    rule: 'From the day your LLC is approved, treat the business like a separate person: its own name, contracts, money, and paperwork. You own it and you work for it. You are not it.',
    tip: { title: 'The order of operations', lines: ['Clear the name.', 'File the articles.', 'Sign the operating agreement.', 'Then get your EIN, free at irs.gov.'] },
    tools: [
      { kind: 'workbook', title: 'Module 5 Workbook', text: 'From what your LLC protects to your formation checklist and sign-off.', img: m5Workbook, alt: 'The first step page from the Module 5 workbook' },
      { kind: 'pdf', title: 'EIN Walkthrough', text: 'How to get your EIN free from the IRS, screen by screen.', img: m5EinWalkthrough, alt: 'The Module 5 EIN walkthrough' },
      { kind: 'pdf', title: 'Operating Agreement Outline', text: 'What your operating agreement should cover, before an attorney reviews it.', img: m5OperatingAgreement, alt: 'The Module 5 operating agreement outline' },
      cheat(5, m5CheatSheet)
    ]
  },
  {
    number: 6, title: 'Licenses, Taxes, Insurance and Contracts', length: '3 to 4 hours, plus a few calls',
    summary: 'Every license, permit, and tax registration is done or marked not required, you have a real insurance quote, and your customer contract is drafted.',
    steps: [
      { title: 'Business snapshot', time: '10 min' },
      { title: 'Licenses and permits finder', time: '60 to 90 min' },
      { title: 'Sales tax check', time: '30 min' },
      { title: 'Employer and payroll accounts', time: '15 min' },
      { title: 'Contractor W-9 checklist and tracker', time: '20 min' },
      { title: 'Insurance checklist and quotes', time: '45 min + calls' },
      { title: 'Customer contract checklist', time: '30 min' },
      { title: 'Sign and submit', time: '10 min' }
    ],
    rule: 'Every line ends as “done” or “not required, and here is where I checked.” A blank is the only wrong answer.',
    tip: { title: 'The W-9 rule', text: 'Collect a W-9 from every contractor before the first payment. Keep it secure, and never upload it anywhere.' },
    tools: [
      { kind: 'workbook', title: 'Module 6 Workbook', text: 'A finder for licenses, sales tax, payroll accounts, insurance, and your contract.', img: m6Workbook, alt: 'The licenses and permits finder from the Module 6 workbook' },
      cheat(6, m6CheatSheet)
    ]
  },
  {
    number: 7, title: 'The Back Office', length: '3 to 4 hours, plus a bank visit',
    summary: 'Your business gets its own bank accounts, books that fill themselves in, a written tax set-aside rule, and the quarterly tax dates on your calendar.',
    steps: [
      { title: 'Commingling check', time: '20 min' },
      { title: 'Bank folder and choices', time: '45 min + bank visit' },
      { title: 'Bookkeeping setup', time: '60 min' },
      { title: 'Your chart of accounts', time: '40 min' },
      { title: 'Tax set-aside rule and draw plan', time: '30 min' },
      { title: 'Quarterly estimated tax calendar', time: '25 min' },
      { title: 'Back office setup checklist', time: '10 min' },
      { title: 'Sign and submit', time: '15 min' }
    ],
    rule: 'The business gets its own money. Every dollar in and out runs through the business account, and a slice of every customer deposit goes to Tax Savings before you spend any of it.',
    tip: { title: 'Your tax set-aside', formula: 'Combined tax rate × profit margin', example: '25% × 60% = 15% of each customer deposit (example rate only)' },
    tools: [
      { kind: 'workbook', title: 'Module 7 Workbook', text: 'Bank accounts, bookkeeping, your tax set-aside rule, and your tax calendar.', img: m7Workbook, alt: 'The tax set-aside page from the Module 7 workbook' },
      { kind: 'excel', title: 'Starter Chart of Accounts', text: 'A clean set of accounts to load into your bookkeeping software.' },
      { kind: 'excel', title: 'Tax Set-Aside Calculator', text: 'Works out the slice of every deposit to move to Tax Savings.' },
      cheat(7, m7CheatSheet)
    ]
  },
  {
    number: 8, title: 'Get Found', length: '3 to 4 hours, plus waiting on Google',
    summary: 'You finish with your own domain, a business email, a live one-page website, a Google Business Profile if you serve customers in person, an honest way to ask for reviews, and basic security.',
    steps: [
      { title: 'Domain and business email', time: '45 min' },
      { title: 'Website one-liner worksheet', time: '30 min' },
      { title: 'Launch-ready website checklist and 5-second test', time: '90 min' },
      { title: 'Google Business Profile setup checklist', time: '40 min + waiting' },
      { title: 'Reviews and testimonials plan, plus templates', time: '20 min' },
      { title: 'Tech starter checklist', time: '45 min' },
      { title: 'Sign and submit', time: '10 min' }
    ],
    rule: 'Your website isn’t about you. A stranger should know in five seconds what problem you solve, who it’s for, and how to buy. A plain site that’s live this week beats a perfect site that’s live never.',
    tip: { title: 'The 5-second test', text: 'Show your site to three strangers for five seconds. You pass if at least two can say what you offer and what to click.' },
    tools: [
      { kind: 'workbook', title: 'Module 8 Workbook', text: 'Domain, email, a launch-ready website checklist, and your Google profile.', img: m8Workbook, alt: 'The launch-ready website checklist from the Module 8 workbook' },
      { kind: 'pdf', title: 'Review Request Templates', text: 'Ready-to-send messages for asking every customer for a review, the honest way.', img: m8ReviewTemplates, alt: 'The Module 8 review request templates' },
      cheat(8, m8CheatSheet)
    ]
  },
  {
    number: 9, title: 'Get Customers', length: 'About 3 hours, plus the outreach',
    summary: 'You finish with 50 names, at least 20 people contacted, a weekly sales hour on your calendar, and a 30-day marketing plan.',
    steps: [
      { title: 'Your first 50 names' },
      { title: 'Your outreach messages' },
      { title: 'Your weekly sales hour' },
      { title: 'Your follow-up plan' },
      { title: 'Your 30-day marketing plan' },
      { title: 'Sign and submit' }
    ],
    rule: 'Warm outreach first, then content, then paid ads. Cold outreach waits until you know what works.',
    tip: { title: 'The four-part message', lines: ['A personal line.', 'What you’re doing, in one sentence.', 'One small ask.', 'An easy out.'] },
    tools: [
      { kind: 'workbook', title: 'Module 9 Workbook', text: 'Your first 50 names, your messages, your sales hour, and a 30-day plan.', img: m9Workbook, alt: 'The first 50 names page from the Module 9 workbook' },
      { kind: 'pdf', title: 'Outreach Script Pack', text: 'Messages for friends, past coworkers, and introductions, ready to adapt.', img: m9OutreachScripts, alt: 'The Module 9 outreach script pack' },
      { kind: 'excel', title: 'Outreach Tracker', text: 'Who you’ve contacted, when to follow up, and what happened.' },
      cheat(9, m9CheatSheet)
    ]
  },
  {
    number: 10, title: 'First Sale and Running the Business', length: 'About 2 hours, plus your first sale',
    summary: 'Get paid, record it right, set the two habits that keep the business healthy, and check off all ten proofs to graduate.',
    steps: [
      { title: 'Your invoice and payment terms' },
      { title: 'Record the first sale the right way' },
      { title: 'The owner’s 30-minute monthly close' },
      { title: 'The weekly CEO hour' },
      { title: 'Hire-help decision sheet' },
      { title: 'Graduation: your 10-point checklist' },
      { title: 'Sign and submit' }
    ],
    rule: 'Use the shortest payment terms your customer will accept. Every day of terms is a day you lend your customer money for free.',
    tip: { title: 'The weekly CEO hour', text: 'Sixty minutes, every week: your scorecard, your pipeline, your customers, one big thing, and next week’s plan.' },
    tools: [
      { kind: 'workbook', title: 'Module 10 Workbook', text: 'Invoicing, your first sale, the monthly close, and the CEO hour.', img: m10Workbook, alt: 'The invoice and payment terms page from the Module 10 workbook' },
      { kind: 'excel', title: 'Invoice Template', text: 'Works out the due date, line totals, and balance due for you.' },
      { kind: 'pdf', title: 'Graduation Checklist', text: 'The ten proofs your business is open, all in one place.', img: m10GraduationChecklist, alt: 'The Module 10 graduation checklist' },
      cheat(10, m10CheatSheet)
    ]
  },
  {
    number: 11, bonus: true, title: 'Year One and Beyond', length: '3 to 4 hours',
    summary: 'You finish with your first month of reports read and reviewed, a written S corp answer (yes, no, or not yet), and a year-one tax and compliance calendar.',
    steps: [
      { title: 'Read your first month: profit and loss, balance sheet, cash' },
      { title: 'Run the 15-minute monthly review' },
      { title: 'Your S corp numbers and your answer' },
      { title: 'Questions for your tax preparer' },
      { title: 'Home office, vehicle, and accountable plan' },
      { title: 'Your year-one tax and compliance calendar' },
      { title: 'Retirement plan questions and your help plan' },
      { title: 'Sign and submit' }
    ],
    rule: 'This module teaches you how to think about each choice and what to ask. It doesn’t tell you what your election, salary, or filing should be: that’s a conversation with your tax preparer.',
    tip: { title: 'Weeks of bills covered', formula: 'Cash at month end ÷ typical weekly spending', example: '$18,000 ÷ $3,000 = 6 weeks' },
    tools: [
      { kind: 'workbook', title: 'Module 11 Workbook', text: 'Your first month of reports, the S corp question, and a year-one calendar.', img: m11Workbook, alt: 'The first step page from the Module 11 workbook' },
      { kind: 'excel', title: 'S Corp Break-Even Calculator', text: 'Gets you to the right questions for your tax preparer, with your own numbers.' },
      { kind: 'pdf', title: 'Monthly Review Checklist', text: 'The 15-minute monthly review, on one page to keep by your desk.', img: m11MonthlyReview, alt: 'The Module 11 monthly review checklist' },
      cheat(11, m11CheatSheet)
    ]
  }
];

export const PHASES = [
  { title: 'Validate the idea', modules: [1, 2, 3] },
  { title: 'Plan it and make it legal', modules: [4, 5, 6] },
  { title: 'Set up the back office', modules: [7] },
  { title: 'Launch and get customers', modules: [8, 9, 10] },
  { title: 'Bonus: year one', modules: [11] }
];

// The 10-point graduation checklist from Module 10.
export const PROOFS = [
  'A validated offer: 10+ customer conversations and a pre-sale or signed letter of intent',
  'A one-page business plan with a 12-month cash forecast',
  'A formed LLC with its articles of organization and a signed operating agreement',
  'An EIN and the state tax registrations that apply',
  'The business licenses and permits you need',
  'A separate business bank account and payment processor',
  'Bookkeeping software set up with a clean chart of accounts',
  'Basic insurance and a customer contract or terms of service',
  'A live website or listing, plus a Google Business Profile if you’re local',
  'A first paying customer, recorded in the books'
];

// Templates, calculators, scripts, and checklists across all modules (not counting workbooks and cheat sheets).
export const EXTRA_TOOL_COUNT = MODULES.reduce((n, m) => n + m.tools.filter((t) => ['pdf', 'excel', 'calc'].includes(t.kind)).length, 0);

export const FAQS = [
  { q: 'How much time does it take?', a: 'Most modules take two to six hours of work, plus real-world steps like calls, a bank visit, and waiting on your state. About ten focused hours a week is enough to finish the course while working a job.' },
  { q: 'Do I need to quit my job?', a: 'No. If your runway is under six months, the course recommends keeping your job and building on the side.' },
  { q: 'Do I need an idea already?', a: 'One idea is fine, and so are several. In Module 1 you score up to five ideas side by side and pick the strongest.' },
  { q: 'Will I have to talk to strangers?', a: 'Yes, in Module 2. You’ll reach out to 25 to 30 people to land at least 10 short conversations, with at least half being people you didn’t know before. A script keeps each call to 15 minutes.' },
  { q: 'What will I have when I finish?', a: 'A business that’s open: an LLC, licenses, insurance, a bank account, clean books, a live website, and your first paying customer recorded. Module 10 ends with a 10-point graduation checklist so you can see every proof in one place.' },
  { q: 'Is this legal, tax, or financial advice?', a: 'No. The course is educational material, not legal, tax, or financial advice for your specific situation.' }
];
