/** Website demos built for clinics and local businesses (hosted separately). */
export interface Demo {
  id: string;
  client: string;
  title: string;
  description: string;
  category: string;
  url: string;
  /** If set, the demo is passcode-gated. The passcode itself is never shown publicly. */
  passcodeProtected?: boolean;
  dateAdded: string;
  featured?: boolean;
  /** Gradient classes for the card thumbnail */
  gradient: string;
  /** Optional real preview image for the card thumbnail (same-origin path) */
  image?: string;
  /** Optional client brand wordmark rendered as a logo plate over the thumbnail */
  brandName?: string;
  brandSub?: string;
  /** Brand mark drawn on the logo plate: 'lotus' (default), 'tooth' or 'braided-bun' */
  brandMark?: 'lotus' | 'tooth' | 'braided-bun';
  /** Accent colour (hex) for the logo-plate mark */
  brandAccent?: string;
  /** object-position for the preview image (defaults to top) */
  imagePosition?: string;
  /** If true, the card is hidden from the /demos listing (direct link still works) */
  hidden?: boolean;
}

export const DEMOS: Demo[] = [
  {
    id: 'greater-heights-hair',
    client: 'Greater Heights Hair',
    title: 'Salon Website + Booking Dashboard',
    description:
      'An Afro-Caribbean salon website with its own booking system — clients pick a style and a free time, the owner and her team confirm it in a salon dashboard, and WhatsApp confirmations, reminders and new-booking alerts go out from the salon number.',
    category: 'Website + Dashboard',
    url: '/demos/greater-heights/',
    dateAdded: '18 Nov 2026',
    featured: true,
    gradient: 'from-amber-500 via-orange-700 to-rose-900',
    image: '/demos/greater-heights/images/hero-braids.jpg',
    imagePosition: 'center 22%',
    brandName: 'Greater Heights',
    brandSub: 'Afro Hair · Tooting',
    brandMark: 'braided-bun',
  },
  {
    id: 'family-dental-3d-immersive',
    client: 'Family Dental & Aesthetic Clinic',
    title: 'Immersive 3D Website',
    description:
      'A cinematic 3D scroll experience — take a tooth apart layer by layer, explore treatments in interactive 3D, and book through an on-page assistant.',
    category: '3D Experience',
    url: '/demos/family-dental/',
    dateAdded: '8 Oct 2026',
    featured: true,
    gradient: 'from-indigo-500 via-purple-500 to-fuchsia-500',
    image: '/demos/family-dental/media/journey-4-treatment.jpg',
    imagePosition: 'center 32%',
    brandName: 'Family Dental',
    brandSub: '& Aesthetic Clinic',
    brandMark: 'tooth',
    brandAccent: '#5E3A5C',
  },
  {
    id: 'family-dental-simple',
    client: 'Family Dental & Aesthetic Clinic',
    title: 'Simple Website',
    description:
      'Clean and fast clinic website — home, about, services with 15 treatment pages, reviews and contact, with a chat booking assistant built in.',
    category: 'Business Website',
    url: 'https://flourishing-figolla-d8bb17.netlify.app/',
    dateAdded: '8 Oct 2026',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    image: 'https://flourishing-figolla-d8bb17.netlify.app/images/media/hero-family.jpg',
    brandName: 'Family Dental',
    brandSub: '& Aesthetic Clinic',
    brandMark: 'tooth',
    brandAccent: '#5E3A5C',
  },
  {
    id: 'sinma-hair-3d-immersive',
    client: 'Sinma Hair And Beauty',
    title: 'Immersive 3D Website',
    description:
      'A cinematic 3D salon website — floating 3D cards and a rotating 3D gallery, online booking, a 24/7 assistant and WhatsApp automation that confirms every booking and reminds every client.',
    category: '3D Experience',
    url: '/demos/sinma-3d/',
    dateAdded: '21 Oct 2026',
    gradient: 'from-fuchsia-500 via-purple-600 to-indigo-600',
    image: '/demos/sinma-3d/assets/img/hero.jpg',
    brandName: 'Sinma',
    brandSub: 'Hair & Beauty Salon',
  },
  {
    id: 'sinma-hair-simple',
    client: 'Sinma Hair And Beauty',
    title: 'Simple Website',
    description:
      'Clean and fast salon website — services, gallery and contact, with online booking, a chat booking assistant and WhatsApp confirmations and reminders built in.',
    category: 'Business Website',
    url: '/demos/sinma-classic/',
    dateAdded: '21 Oct 2026',
    gradient: 'from-amber-400 via-orange-500 to-rose-500',
    image: '/demos/sinma-classic/assets/img/hero.jpg',
    brandName: 'Sinma',
    brandSub: 'Hair & Beauty Salon',
    hidden: true,
  },
];

/**
 * Working business-app demos served from /public/demos/<slug>/. Each one
 * solves one problem we write about on the blog (`post`). Thumbnails are
 * real screenshots in /public/demos/thumbs/<slug>.webp.
 */
export interface DemoApp {
  slug: string;
  name: string;
  /** The problem it solves, in one line. */
  problem: string;
  /** What the demo shows. */
  description: string;
  industry: 'Retail & shops' | 'E-commerce' | 'Food & hospitality' | 'Health' | 'Education & fitness' | 'Property & venues' | 'Services & trades' | 'Sales & admin';
  /** Blog post that explains the problem. */
  post?: string;
}

export const DEMO_APPS: DemoApp[] = [
  { slug: 'bizbot', name: 'BizBot', industry: 'Sales & admin', post: 'ai-assistant-whatsapp-website-any-business',
    problem: 'Customers message after hours and buy elsewhere.',
    description: 'An AI assistant for any business that answers on WhatsApp and the website 24/7, in English or Urdu.' },
  { slug: 'foodbot', name: 'FoodBot', industry: 'Food & hospitality', post: 'whatsapp-ai-restaurant-ordering',
    problem: 'Rush-hour calls go unanswered and orders go to competitors.',
    description: 'A WhatsApp ordering bot that takes the menu order, confirms it and sends it to the kitchen.' },
  { slug: 'supportai', name: 'SupportAI', industry: 'E-commerce', post: 'wismo-most-expensive-sentence',
    problem: '“Where is my order?” eats hours of support time.',
    description: 'An AI support agent connected to order and courier data that gives real tracking answers instantly.' },
  { slug: 'codconfirm', name: 'CODConfirm', industry: 'E-commerce', post: 'unconfirmed-cod-orders',
    problem: 'Unconfirmed cash-on-delivery orders get refused at the door.',
    description: 'Confirms every COD order on WhatsApp before it ships, so fake and impulse orders never leave the warehouse.' },
  { slug: 'tikfulfill', name: 'TikFulfill', industry: 'E-commerce', post: 'tiktok-shop-dispatch-penalty',
    problem: 'A viral day means hundreds of orders and missed dispatch deadlines.',
    description: 'Automatic TikTok Shop fulfilment: orders pulled in, labels printed and dispatch tracked against the deadline.' },
  { slug: 'shopconsole', name: 'ShopConsole', industry: 'E-commerce', post: 'multiple-tiktok-shops-one-dashboard',
    problem: 'Five TikTok shops, five logins, no idea where the money is.',
    description: 'One dashboard for every TikTok shop: orders, revenue and stock side by side.' },
  { slug: 'khatabook', name: 'KhataBook', industry: 'Retail & shops', post: 'digital-khata-udhaar-notebook',
    problem: 'Udhaar in paper notebooks quietly goes missing.',
    description: 'A digital khata for shopkeepers that records credit and sends polite WhatsApp payment reminders.' },
  { slug: 'profitlens', name: 'ProfitLens', industry: 'Retail & shops', post: 'shopkeeper-real-profit',
    problem: 'Sales are up but the shopkeeper doesn’t know the real profit.',
    description: 'Shows real daily profit after costs, so the owner sees whether the shop is growing or just busy.' },
  { slug: 'expiryguard', name: 'ExpiryGuard', industry: 'Retail & shops', post: 'expired-stock-customer-complaints',
    problem: 'Expired stock reaches customers and costs trust.',
    description: 'Tracks batch expiry dates and warns before stock goes bad, so nothing expired is sold.' },
  { slug: 'salonbook', name: 'SalonBook', industry: 'Services & trades', post: 'salon-empty-chair',
    problem: 'Double bookings and no-shows leave chairs empty.',
    description: 'Salon booking with locked slots, automatic WhatsApp reminders and client history.' },
  { slug: 'clinictoken', name: 'ClinicToken', industry: 'Health', post: 'clinic-patient-token-queues',
    problem: 'Patients wait for hours with no idea when their turn comes.',
    description: 'Digital patient tokens with live queue status, so patients arrive when it is nearly their turn.' },
  { slug: 'scriptrefill', name: 'ScriptRefill', industry: 'Health', post: 'pharmacy-refill-reminders',
    problem: 'Regular patients run out of medicine and buy elsewhere.',
    description: 'Refill reminders for pharmacies that bring chronic patients back before their medicine runs out.' },
  { slug: 'feechaser', name: 'FeeChaser', industry: 'Education & fitness', post: 'school-fee-defaulters-reminders',
    problem: 'Teachers spend mornings chasing unpaid fees.',
    description: 'A fee-collection dashboard for schools with automatic reminders to parents and a live defaulters list.' },
  { slug: 'classflow', name: 'ClassFlow', industry: 'Education & fitness', post: 'gym-membership-churn-early-warning',
    problem: 'Gym members quit in month three without warning.',
    description: 'Flags members whose attendance is dropping so the gym can win them back early.' },
  { slug: 'rentguard', name: 'RentGuard', industry: 'Property & venues', post: 'late-rent-reminders-property-managers',
    problem: 'Rent arrives late because reminders live on paper.',
    description: 'A rent-collection dashboard with automatic follow-ups for landlords and property managers.' },
  { slug: 'viewbook', name: 'ViewBook', industry: 'Property & venues', post: 'real-estate-viewing-no-shows',
    problem: 'Viewing no-shows and cold buyers cost agents sales.',
    description: 'Property-viewing booking with confirmations, reminders and follow-ups after every visit.' },
  { slug: 'hallbook', name: 'HallBook', industry: 'Property & venues', post: 'wedding-hall-double-booking',
    problem: 'One double-booked hall is a reputation disaster.',
    description: 'Wedding-hall booking that locks dates, tracks vendors and chases payment milestones.' },
  { slug: 'leasemind', name: 'LeaseMind', industry: 'Property & venues', post: 'coworking-space-booking-chaos',
    problem: 'Room bookings in WhatsApp chats and invoices from memory.',
    description: 'Room and seat booking plus invoicing for co-working spaces.' },
  { slug: 'jobtrack', name: 'JobTrack', industry: 'Services & trades', post: 'home-service-job-scheduling-chaos',
    problem: 'Jobs in a notebook and customers asking where the technician is.',
    description: 'One board for every job, technician and quote, with WhatsApp updates to customers.' },
  { slug: 'carcare', name: 'CarCare', industry: 'Services & trades', post: 'auto-workshop-service-reminders',
    problem: 'Customers forget their car service and go elsewhere.',
    description: 'Digital job cards and service-due reminders for auto workshops.' },
  { slug: 'leadcrm', name: 'LeadCRM', industry: 'Sales & admin', post: 'cold-leads-buried-money',
    problem: 'Warm leads die in spreadsheets and inboxes.',
    description: 'A simple CRM that keeps every lead, conversation and follow-up in one place.' },
  { slug: 'proposalgen', name: 'ProposalGen', industry: 'Sales & admin', post: 'slow-proposals-lose-clients',
    problem: 'Two days writing a proposal while the client hires someone else.',
    description: 'Branded proposals in minutes — sent, tracked when opened, and accepted online.' },
  { slug: 'invoicechaser', name: 'InvoiceChaser', industry: 'Sales & admin', post: 'freelancer-invoice-chasing',
    problem: 'Freelancers spend hours chasing their own payments.',
    description: 'Automatic invoice reminder sequences with templates and payment links.' },
  { slug: 'hirepipe', name: 'HirePipe', industry: 'Sales & admin', post: 'candidate-ghosting-recruiters',
    problem: 'Great candidates accept other offers while hiring stalls.',
    description: 'A hiring pipeline with interview scheduling and candidate follow-ups.' },
  { slug: 'agentcheckout', name: 'AgentCheckout', industry: 'E-commerce', post: 'your-customers-ai-can-now-pay-you',
    problem: 'A customer’s AI agent can shop your store but can’t pay you at checkout.',
    description: 'Lets a customer’s AI agent pay you at checkout through ChatGPT Wallet — the order lands with payment, no app-switching.' },
  { slug: 'adpilot', name: 'AdPilot', industry: 'Sales & admin', post: 'ai-agents-run-your-ads-inmobi-accelerate',
    problem: 'Ad spend is scattered across five platforms and nobody can see what each pound earned.',
    description: 'Seven AI agents plan the audience, write the ad, launch it on Google, Meta, TikTok and ChatGPT Ads, and optimise daily — with one combined report of what each channel earned.' },
  { slug: 'sourcepilot', name: 'SourcePilot', industry: 'E-commerce', post: 'ai-sourcing-agent-finds-your-supplier-accio',
    problem: 'Finding a reliable supplier and knowing the margin before ordering takes weeks of spreadsheets.',
    description: 'An AI sourcing agent that finds and vets suppliers, compares landed prices, shows the margin per unit, and drafts the first order for your approval.' },
  { slug: 'textpilot', name: 'TextPilot', industry: 'Retail & shops', post: 'ai-agents-live-in-text-messages',
    problem: 'Customers text instead of opening your app — and the message sits unanswered after hours.',
    description: 'A WhatsApp/SMS agent that answers stock questions, confirms bookings, sends reminders and chases no-shows — all inside the customer’s own chat thread, with the owner approving every send.' },
  { slug: 'giftpilot', name: 'GiftPilot', industry: 'Sales & admin', post: 'ai-gift-wins-the-meeting-daymaker',
    problem: 'Cold emails get ignored — and generic gifts get forgotten just as fast.',
    description: 'An AI gift-finder that researches the prospect, picks a personal gift inside your budget, drafts the note, and sends it in your branding — with your approval before anything is spent.' },
  { slug: 'shopsense', name: 'ShopSense', industry: 'Retail & shops', post: 'ask-your-shop-anything-ai-agent',
    problem: 'The shop’s numbers live in five dashboards — and the evening is gone before the real question gets asked.',
    description: 'Ask your shop a question in plain words and get an answer from your own sales, stock and refund data — then let the agent draft your Google ad campaign and wait for your approval before anything is spent.' },
  { slug: 'marketpilot', name: 'MarketPilot', industry: 'Sales & admin', post: 'ai-marketing-agent-waits-for-your-yes',
    problem: 'Marketing is the second job nobody has time for — and the first thing dropped when the real work piles up.',
    description: 'An AI marketing agent that drafts the week’s posts, watches your ad accounts and flags what to pause or raise — with your approval before anything goes out or gets spent.' },
  { slug: 'marketcrew', name: 'MarketCrew', industry: 'Sales & admin', post: 'ai-marketing-team-15-specialists-hike',
    problem: 'Marketing is the second job nobody has time for — and a generic chatbot guesses what to post instead of reading your numbers.',
    description: 'A team of 15 AI marketing specialists that plans the week from your own Analytics, Search Console and Business Profile numbers — with your approval before anything goes out.' },
  { slug: 'designdesk', name: 'DesignDesk', industry: 'Sales & admin', post: 'wordpress-ai-design-agent-miles',
    problem: 'The website looks five years old, a redesign costs money, and doing it yourself costs weekends.',
    description: 'Describe the business in one sentence and an AI design agent returns a full WordPress theme — colours, fonts, layout and imagery — ready for your approval before anything goes live.' },
  { slug: 'callagent', name: 'CallAgent', industry: 'Sales & admin', post: 'ai-agents-get-their-own-phone-number',
    problem: 'The phone rings while you are with a customer — and by the time you call back, the booking has gone elsewhere.',
    description: 'Give your AI agent its own phone number: it calls and texts customers for reminders and rebookings, and every conversation lands in one log — with your approval before anything goes out.' },
  { slug: 'fallbackdesk', name: 'FallbackDesk', industry: 'Sales & admin', post: 'whatsapp-evicts-ai-agents-december-14',
    problem: 'Your booking agent lives on WhatsApp — and one policy change or outage can silence it mid-conversation.',
    description: 'One booking agent on WhatsApp, website chat and SMS: if a channel goes dark, the same agent keeps booking through the others, with the diary and every conversation intact in one log.' },
  { slug: 'shopyear', name: 'ShopYear', industry: 'Retail & shops', post: 'two-ai-agents-ran-business-year-5550-to-73596-vending-bench',
    problem: 'An agent running your shop for a year sounds great — until it spends, refunds or messages customers with no visible log.',
    description: 'A simulated shop year run by two agents: price tests, supplier renegotiation and expansion decisions, each logged, with owner approval gates before money moves.' },
  { slug: 'costperjob', name: 'CostPerJob', industry: 'Sales & admin', post: 'dont-pay-claude-api-rates-821-points-cost-per-task',
    problem: 'Two models at the same token price can produce bills four times apart — and the quote never shows it.',
    description: 'The same support inbox run on two models at one token price, with live token counters and cost per resolved ticket kept in plain sight.' },
  { slug: 'agentfleet', name: 'AgentFleet', industry: 'Sales & admin', post: 'anthropic-shadow-company-agents-10x-staff-73-million-views',
    problem: 'Once agents outnumber people, nobody can read everything they do — the owner finds out about the unapproved refund from the customer.',
    description: 'Ten agents working the inbox, bookings and orders, with only flagged actions waiting in one approval queue and a full log behind them.' },
  { slug: 'planrace', name: 'PlanRace', industry: 'Services & trades', post: 'software-singularity-faster-to-build-than-plan-648-points',
    problem: 'A working booking screen now appears in minutes — but cancellation rules, refund limits and approval gates still take human time.',
    description: 'An owner describes a booking app in plain words and two clocks race: the screen builds in seconds while the planning checklist of rules, limits and approvals is still being written.' },
];

/** Display order on /demos — our core customers first. */
export const DEMO_INDUSTRIES: DemoApp['industry'][] = [
  'E-commerce',
  'Retail & shops',
  'Food & hospitality',
  'Health',
  'Services & trades',
  'Education & fitness',
  'Property & venues',
  'Sales & admin',
];
