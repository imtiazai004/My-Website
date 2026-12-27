/**
 * Real projects only, each checked against the imtiazai004 GitHub account. Every entry here maps to a product we run, a build
 * we delivered, or a live deployment. Source code is never linked from the site. No stock photos, no
 * invented metrics — the `status` label says honestly where each one stands.
 *
 * This file is the single source of truth for the Work section on the
 * homepage, the /work page, llms.txt and the Organization structured data.
 */

export type ProjectStatus =
  | 'In daily use'
  | 'Live product'
  | 'Live'
  | 'Completed'
  | 'In development'
  | 'Prototype'
  | 'Hackathon build' | 'Government project';

export interface WorkProject {
  slug: string;
  title: string;
  /** One sentence: what it is and who it is for. */
  summary: string;
  /** Two to four sentences of detail for the /work page and the modal. */
  description: string;
  category: string;
  status: ProjectStatus;
  tags: string[];
  /** Real screenshot in /public/work, if one exists. */
  image?: string;
  /** The picture's own width in pixels, when it is not 1100. */
  imageWidth?: number;
  imageAlt?: string;
  /** App screens keep their left side when the frame is narrower than the picture. */
  keepLeft?: boolean;
  links?: {
    live?: string;
    download?: string;
    page?: string;
  };
  /** Shown in order as steps when there is no screen to show. */
  steps?: string[];
  /** Gradient used when there is no illustration. */
  gradient: string;
  icon: 'shield' | 'scissors' | 'search' | 'scan' | 'store' | 'tooth' | 'bike' | 'bot' | 'sparkles' | 'school' | 'chart' | 'book' | 'youtube' | 'mic' | 'file' | 'eye' | 'table';
}

export const PROJECTS: WorkProject[] = [
  {
    slug: 'greater-heights-hair',
    title: 'Greater Heights Hair',
    summary: 'An Afro-Caribbean hair salon in Tooting, London. Clients pick a style and a free time on the website, and the salon confirms it from its own dashboard.',
    description:
      'An Afro-Caribbean hair salon in Tooting, London. Clients pick a style, a day and a free time without making an account. The owner and stylists confirm it from their own dashboard, which also holds the calendar, client records, prices, opening hours and earnings, and the client gets the confirmation on WhatsApp.',
    category: 'Website',
    status: 'Live',
    tags: ['Booking system', 'Salon dashboard', 'Netlify Functions', 'WhatsApp'],
    links: { live: '/demos/greater-heights/' },
    image: '/work/greater-heights.webp',
    imageWidth: 1400,
    imageAlt: 'Greater Heights Hair website: a woman with braided hair beside the headline and a Book an appointment button',
    gradient: 'from-amber-500 to-rose-900',
    icon: 'scissors',
  },
  {
    slug: 'family-dental-3d',
    title: 'Family Dental 3D Website',
    summary: 'Immersive 3D scroll website for a dental clinic, with an on-page booking assistant.',
    description:
      'Visitors take a tooth apart layer by layer, explore treatments in interactive 3D and book through a chat assistant.',
    category: 'Website',
    status: 'Live',
    tags: ['Three.js', 'GSAP', 'Vite'],
    links: { live: '/demos/family-dental/' },
    image: '/work/dental.webp',
    imageAlt: 'Family Dental website showing a 3D tooth separated into enamel, dentin, pulp and roots',
    gradient: 'from-cyan-500 to-teal-600',
    icon: 'tooth',
  },
  {
    slug: 'sinma-hair-beauty',
    title: 'Sinma Hair & Beauty',
    summary: 'Website for a hair and beauty salon in Tooting, London, with online booking and a searchable price list.',
    description:
      'Clients search every service and price, reserve a time online and get confirmation on WhatsApp. A 24/7 assistant answers questions about hours and treatments. Built in two versions: a 3D scroll design and a lighter classic one.',
    category: 'Website',
    status: 'Live',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp booking'],
    image: '/work/sinma.webp',
    imageAlt: 'Sinma Hair and Beauty website home page with booking buttons',
    links: { live: '/demos/sinma-3d/' },
    gradient: 'from-rose-400 to-rose-700',
    icon: 'sparkles',
  },
  {
    slug: 'family-dental-classic',
    title: 'Family Dental Clinic Website',
    summary: 'The fast, classic site for the same clinic: 15 treatment pages and a chat assistant that takes bookings.',
    description:
      'A clean, quick website for a dental clinic in Peshawar, with 15 treatment pages, reviews, WhatsApp contact and a chat assistant that takes appointment requests.',
    category: 'Website',
    status: 'Live',
    tags: ['Next.js', 'Booking assistant', 'WhatsApp'],
    links: { live: '/demos/family-dental-classic/' },
    image: '/work/dental-classic.webp',
    imageAlt: 'Family Dental clinic website home page with booking and call buttons',
    gradient: 'from-purple-400 to-purple-800',
    icon: 'tooth',
  },
  {
    slug: 'dnc-bajaur',
    title: 'District Nerve Center Bajaur',
    summary: 'Emergency coordination system for the Bajaur district control room in Khyber Pakhtunkhwa.',
    description:
      'The first district. The system was designed here around how the control room staff really work: every emergency is logged once, sent to the responsible officer on WhatsApp and escalated when nobody answers.',
    category: 'Government system',
    status: 'In daily use',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'WhatsApp alerts'],
    gradient: 'from-sky-600 to-indigo-700',
    icon: 'shield',
  },
  {
    slug: 'dnc-dir-lower',
    title: 'District Nerve Center Dir Lower',
    summary: 'A separate emergency and coordination system for District Dir Lower, live since November 2026.',
    description:
      'The second district, live since November 2026. Dir Lower runs its own separate system with its own data, and it has grown beyond emergencies into complaints, development projects, directives and daily reporting.',
    category: 'Government system',
    status: 'Live',
    image: '/work/dnc-home.webp',
    imageWidth: 1700,
    imageAlt: 'District Nerve Center home screen for Dir Lower, with sample data',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'WhatsApp alerts'],
    gradient: 'from-sky-600 to-indigo-700',
    icon: 'shield',
  },
  {
    slug: 'dnc-bannu',
    title: 'District Nerve Center Bannu',
    summary: 'Emergency system for District Bannu, where citizens can also report by WhatsApp.',
    description: 'The control room logs each emergency and the officer is alerted on WhatsApp. Citizens can report by WhatsApp too, and the control room decides what happens with every report.',
    category: 'Government system',
    status: 'Government project',
    tags: ['WhatsApp alerts'],
    gradient: 'from-sky-600 to-indigo-700',
    icon: 'shield',
  },
  {
    slug: 'sellops',
    title: 'SellOps',
    summary: 'Operations dashboard for TikTok Shop agencies and Etsy sellers.',
    description:
      'Revenue tracking, creator management, invoicing and payroll for TikTok Shop agencies, plus AI niche research and listing generation for Etsy — in one login.',
    category: 'SaaS',
    status: 'Completed',
    tags: ['Next.js', 'PostgreSQL (Neon)', 'Better Auth', 'Claude API'],
    image: '/work/sellops.webp',
    imageWidth: 1500,
    imageAlt: 'SellOps TikTok Shop dashboard with revenue, creators, invoices and payroll, filled with sample data',
    keepLeft: true,
    gradient: 'from-fuchsia-600 to-purple-700',
    icon: 'store',
  },
  {
    slug: 'pnl-dashboard',
    title: 'Multi-Channel P&L Dashboard',
    summary: 'Real profit across Shopify, Amazon, eBay and TikTok Shop on one screen.',
    description:
      'Shopify and Amazon connect directly; eBay and TikTok Shop work from the reports a seller can already download. Product costs, fees, refunds, shipping and ads are taken off, so the owner sees net profit by channel and by month.',
    category: 'Finance tool',
    status: 'Prototype',
    tags: ['Next.js', 'PostgreSQL', 'Shopify API', 'Amazon SP-API'],
    image: '/work/pnl.webp',
    imageWidth: 1300,
    imageAlt: 'P&L dashboard with net revenue, ad spend and net profit by month across four sales channels, filled with sample data',
    keepLeft: true,
    gradient: 'from-blue-600 to-emerald-600',
    icon: 'chart',
  },
  {
    slug: 'smart-education',
    title: 'SmartEdu',
    summary: 'Prototype of a school management system, with a view for each role.',
    description:
      'Student records, attendance, exam results, fees and a guardian view. AI reads paper lists and marks sheets, so nobody types them again.',
    category: 'Web app',
    status: 'Prototype',
    tags: ['React', 'Firebase', 'Gemini'],
    image: '/work/smartedu.webp',
    imageWidth: 1300,
    imageAlt: 'SmartEdu finance overview with fee revenue by class, filled with sample data',
    keepLeft: true,
    gradient: 'from-sky-500 to-blue-700',
    icon: 'school',
  },
  {
    slug: 'whatsapp-campaign-dashboard',
    title: 'WhatsApp Campaign Dashboard',
    summary: 'Sends approved WhatsApp messages and shows who received, read and answered them.',
    description:
      'Built on the official WhatsApp Cloud API. It sends approved templates at a set daily pace, collects every reply in one inbox and leaves real questions to a person. Anyone who writes STOP is taken off the list at once.',
    category: 'Business tool',
    status: 'Completed',
    tags: ['Node.js', 'Express', 'Supabase', 'WhatsApp Cloud API'],
    image: '/work/whatsapp-sender.webp',
    imageWidth: 1300,
    imageAlt: 'WhatsApp dashboard with sent, delivered, read and replied counts and a contact list, filled with sample data',
    keepLeft: true,
    gradient: 'from-emerald-500 to-violet-600',
    icon: 'bot',
  },
  {
    slug: 'composer-ocr',
    title: 'Composer AI Document Scanner',
    summary: 'Extracts text from photos and scans in English and Urdu; installs as an app on phone or desktop.',
    description:
      'Upload one or many pages and get clean, editable text back. Uses Gemini with an EasyOCR fallback and runs as a progressive web app.',
    category: 'AI tool',
    status: 'Completed',
    tags: ['Python', 'Streamlit', 'Gemini', 'OCR'],
    image: '/work/composer.webp',
    imageWidth: 1300,
    imageAlt: 'Composer with a sample invoice uploaded and ready to be turned into text',
    keepLeft: true,
    gradient: 'from-indigo-500 to-violet-600',
    icon: 'scan',
  },
  {
    slug: 'dir-ride',
    title: 'Dir Ride',
    summary: 'Bike taxi app for Timergara, where the customer offers a fare and the rider accepts or replies with a rate.',
    description:
      'Customers book a bike, follow the rider on the map and can call for help with an SOS button. Riders set their own rate and see each trip in a wallet. Parcels, shops, food and an admin panel are part of the same app. The screens come from the design prototype.',
    category: 'Mobile app',
    status: 'In development',
    tags: ['Flutter', 'Supabase', 'Next.js'],
    image: '/work/dir-ride.webp',
    imageWidth: 1300,
    imageAlt: 'Three Dir Ride phone screens: booking a ride with a fare offer, following the rider, and a rider accepting a request, with sample data',
    gradient: 'from-orange-500 to-stone-800',
    icon: 'bike',
  },
  {
    slug: 'soft-clipper',
    title: 'Soft Clipper',
    summary: 'Windows and Mac app that turns long videos into ready-to-post vertical clips for TikTok, Reels and Shorts.',
    description:
      'AI finds the strongest moments in a long video, reframes them to 9:16 while keeping the speaker in frame, burns in captions and exports finished clips. Sold as a one-time purchase through its own website.',
    category: 'Desktop app',
    status: 'Live product',
    tags: ['Python', 'FastAPI', 'React', 'Gemini'],
    links: { live: 'https://softclipper.pro' },
    image: '/work/clipper.webp',
    imageAlt: 'Soft Clipper website: one long video turned into three vertical clips',
    gradient: 'from-slate-800 to-slate-950',
    icon: 'scissors',
  },
  {
    slug: 'etsy-automation',
    title: 'Etsy Automation Tool',
    summary: 'Helps Etsy sellers research a niche, make a digital product and prepare the listing.',
    description:
      'Compare niches and competitors, create printable PDF, SVG and image products with AI, keep them in one library and send them to a connected Etsy shop.',
    category: 'Business tool',
    status: 'Prototype',
    tags: ['React', 'TypeScript', 'FastAPI', 'SQLite'],
    image: '/work/etsy-tool.webp',
    imageWidth: 1300,
    imageAlt: 'Etsy Automation dashboard with niches, products and recent listings, filled with sample data',
    keepLeft: true,
    gradient: 'from-orange-500 to-amber-600',
    icon: 'store',
  },
  {
    slug: 'voxgen',
    title: 'VoxGen',
    summary: 'Text-to-speech app with several natural-sounding voices.',
    description: 'Gemini-powered speech generation with voice selection and natural prosody.',
    category: 'AI tool',
    status: 'Completed',
    tags: ['React', 'Gemini TTS'],
    image: '/work/voxgen.webp',
    imageWidth: 1300,
    imageAlt: 'VoxGen screen with a list of voices and a text box ready to be read aloud',
    keepLeft: true,
    gradient: 'from-pink-500 to-fuchsia-600',
    icon: 'mic',
  },
  {
    slug: 'profitflow',
    title: 'ProfitFlow',
    summary: 'Profit & loss and balance-sheet reports for small businesses, built from uploaded statements.',
    description:
      'AI reads bank and sales statements, categorises entries and produces P&L and balance-sheet PDFs a shop owner can hand to an accountant.',
    category: 'Finance tool',
    status: 'Completed',
    tags: ['React', 'Express', 'SQLite', 'Gemini'],
    image: '/work/profitflow.webp',
    imageWidth: 1300,
    imageAlt: 'ProfitFlow dashboard with income, expenses and net profit, filled with sample data',
    keepLeft: true,
    gradient: 'from-lime-500 to-emerald-600',
    icon: 'chart',
  },
  {
    slug: 'school-finance-system',
    title: 'School Finance System',
    summary: 'Offline fee management for schools on Windows — no internet needed.',
    description:
      'Student records, fee collection, receipts and payment tracking, shared across the school network from one PC. One-click setup.',
    category: 'Desktop app',
    status: 'Completed',
    tags: ['Python', 'Flask', 'SQLite', 'Windows'],
    steps: ['Student added once', 'Fee collected at the desk', 'Receipt printed', 'Balance updated on every PC'],
    gradient: 'from-blue-600 to-blue-800',
    icon: 'school',
  },
  {
    slug: 'niche-researcher',
    title: 'Niche Researcher',
    summary: 'Finds similar YouTube channels and the topics trending in a niche over the last 24 hours.',
    description: 'Scrapes channel data and uses Gemini to surface peak-performing videos, rising topics and look-alike creators.',
    category: 'AI tool',
    status: 'Completed',
    tags: ['React', 'Express', 'Gemini'],
    image: '/work/niche.webp',
    imageWidth: 1300,
    imageAlt: 'Niche Researcher dashboard with a view chart and hot categories, filled with sample data',
    keepLeft: true,
    gradient: 'from-red-500 to-rose-700',
    icon: 'youtube',
  },
  {
    slug: 'fixr-ai',
    title: 'Fixr AI',
    summary: 'Voice-first booking agent for local services like AC repair, electricians and plumbers.',
    description:
      'Five cooperating agents (intent, discovery, ranking, booking, follow-up) turn a spoken request in English, Roman Urdu or Urdu into a confirmed booking, with a visible trace of every decision. Built for the Google Antigravity Hackathon 2026.',
    category: 'AI agent',
    status: 'Hackathon build',
    tags: ['Node.js', 'Multi-agent', 'Web Speech API', 'Leaflet'],
    image: '/work/fixr.webp',
    imageWidth: 620,
    imageAlt: 'Fixr AI app home screen with a voice button and home services',
    gradient: 'from-violet-600 to-blue-700',
    icon: 'bot',
  },
  {
    slug: 'script-to-video',
    title: 'Script to Video',
    summary: 'Turns a written script into a video, one scene at a time.',
    description:
      'The script is split into scenes, an image model draws a picture for each one, and the pictures are joined into a finished video. It runs on your own computer.',
    category: 'AI tool',
    status: 'Prototype',
    tags: ['TypeScript', 'Express', 'Stable Diffusion', 'FFmpeg'],
    steps: ['Script typed in', 'Split into scenes', 'A picture made for each scene', 'Joined into one video'],
    gradient: 'from-slate-700 to-teal-700',
    icon: 'sparkles',
  },
  {
    slug: 'nursenotes',
    title: 'NurseNotes',
    summary: 'Turns a nursing student’s own slides and notes into summaries, MCQs and a study plan.',
    description:
      'Answers and questions are generated strictly from the uploaded material, so students revise what their course actually covers.',
    category: 'EdTech',
    status: 'Completed',
    tags: ['React', 'Gemini', 'Firebase'],
    image: '/work/nursenotes.webp',
    imageAlt: 'NurseNotes dashboard with upload, summaries and practice questions',
    keepLeft: true,
    gradient: 'from-teal-500 to-emerald-600',
    icon: 'book',
  },
  {
    slug: 'ai-video-clipper',
    title: 'AI Video Clipper',
    summary: 'A browser tool that finds the strongest moments in a long video and cuts them into short clips.',
    description:
      'Paste the link of a video and AI reads its transcript to suggest the best moments. Cut them all in one go, or set your own start and end times, then download the clips together.',
    category: 'AI tool',
    status: 'Prototype',
    tags: ['Python', 'Streamlit', 'Gemini', 'FFmpeg'],
    steps: ['Video link pasted in', 'AI suggests the best moments', 'Clips cut in one go', 'All clips downloaded together'],
    gradient: 'from-sky-600 to-blue-800',
    icon: 'scissors',
  },
];

/** The order on the site: websites with booking first, then government systems, then apps and tools. */
export const WEBSITE_PROJECTS = PROJECTS.filter((p) => p.category === 'Website');
export const GOVERNMENT_PROJECTS = PROJECTS.filter((p) => p.category === 'Government system');
export const APP_PROJECTS = PROJECTS.filter((p) => !WEBSITE_PROJECTS.includes(p) && !GOVERNMENT_PROJECTS.includes(p));
