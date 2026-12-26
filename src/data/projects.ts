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
  | 'Hackathon build';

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
  /** Shown in the project grids, in this order. */
  featured?: boolean;
  /** Has its own section instead of a place in the grid. */
  flagship?: boolean;
  /** Gradient used when there is no illustration. */
  gradient: string;
  icon: 'shield' | 'scissors' | 'search' | 'scan' | 'store' | 'tooth' | 'bike' | 'bot' | 'sparkles' | 'school' | 'chart' | 'book' | 'youtube' | 'mic' | 'file' | 'eye' | 'table';
}

export const PROJECTS: WorkProject[] = [
  {
    slug: 'dnc-bajaur',
    title: 'District Nerve Center Bajaur',
    summary: 'Emergency coordination system for the Bajaur district control room in Khyber Pakhtunkhwa.',
    description:
      'The first district. The system was designed here around how the control room staff really work: every emergency is logged once, sent to the responsible officer on WhatsApp and escalated when nobody answers.',
    category: 'Government system',
    status: 'In daily use',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'WhatsApp alerts'],
    flagship: true,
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
    image: '/work/dnc-stage.webp',
    imageAlt: 'District Nerve Center launch screen for Dir Lower',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'WhatsApp alerts'],
    flagship: true,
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
    imageAlt: 'SellOps TikTok Shop dashboard with revenue, creators, invoices and payroll, filled with sample data',
    keepLeft: true,
    featured: true,
    gradient: 'from-fuchsia-600 to-purple-700',
    icon: 'store',
  },
  {
    slug: 'smart-education',
    title: 'SmartEdu',
    summary: 'School management system with separate portals for admin, staff and guardians.',
    description:
      'Admissions and onboarding, role-based operations, fee and finance records, staff directory and Gemini-powered analytics.',
    category: 'Web app',
    status: 'Completed',
    tags: ['React', 'Firebase', 'Gemini'],
    image: '/work/smartedu.webp',
    imageAlt: 'SmartEdu finance overview with fee revenue by class, filled with sample data',
    keepLeft: true,
    featured: true,
    gradient: 'from-sky-500 to-blue-700',
    icon: 'school',
  },
  {
    slug: 'composer-ocr',
    title: 'Composer AI Document Scanner',
    summary: 'Extracts text from photos and scans in English and Urdu; installs as an app on phone or desktop.',
    description:
      'Upload one or many pages and get clean, editable text back. Uses Gemini with an EasyOCR fallback and runs as a progressive web app.',
    category: 'AI tool',
    status: 'Live',
    tags: ['Python', 'Streamlit', 'Gemini', 'OCR'],
    links: { live: 'https://composer.aisofttechsolution.com' },
    image: '/work/composer.webp',
    imageAlt: 'Composer with a sample invoice uploaded and ready to be turned into text',
    keepLeft: true,
    featured: true,
    gradient: 'from-indigo-500 to-violet-600',
    icon: 'scan',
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
    imageAlt: 'VoxGen screen with a list of voices and a text box ready to be read aloud',
    keepLeft: true,
    featured: true,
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
    imageAlt: 'ProfitFlow dashboard with income, expenses and net profit, filled with sample data',
    keepLeft: true,
    featured: true,
    gradient: 'from-lime-500 to-emerald-600',
    icon: 'chart',
  },
  {
    slug: 'family-dental-3d',
    title: 'Family Dental 3D Website',
    summary: 'Immersive 3D scroll website for a dental clinic, with an on-page booking assistant.',
    description:
      'Visitors take a tooth apart layer by layer, explore treatments in interactive 3D and book through a chat assistant. A second, simpler version covers 15 treatment pages for clinics that want speed over spectacle.',
    category: 'Website',
    status: 'Live',
    tags: ['Three.js', 'GSAP', 'Vite'],
    links: { live: '/demos/family-dental/' },
    image: '/work/dental.webp',
    imageAlt: 'Family Dental website showing a 3D tooth separated into enamel, dentin, pulp and roots',
    featured: true,
    gradient: 'from-cyan-500 to-teal-600',
    icon: 'tooth',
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
    featured: true,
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
    imageAlt: 'Niche Researcher dashboard with a view chart and hot categories, filled with sample data',
    keepLeft: true,
    featured: true,
    gradient: 'from-red-500 to-rose-700',
    icon: 'youtube',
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
    featured: true,
    gradient: 'from-rose-400 to-rose-700',
    icon: 'sparkles',
  },
  {
    slug: 'soft-clipper',
    title: 'Soft Clipper',
    summary: 'Windows app that turns long videos into ready-to-post vertical clips for TikTok, Reels and Shorts.',
    description:
      'AI finds the strongest moments in a long video, reframes them to 9:16 while keeping the speaker in frame, burns in captions and exports finished clips. Sold as a one-time purchase through its own website.',
    category: 'Desktop app',
    status: 'Live product',
    tags: ['Python', 'FastAPI', 'React', 'Gemini'],
    links: { live: 'https://softclipper.pro' },
    image: '/work/clipper.webp',
    imageAlt: 'Soft Clipper website: one long video turned into three vertical clips',
    featured: true,
    gradient: 'from-slate-800 to-slate-950',
    icon: 'scissors',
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
    featured: true,
    gradient: 'from-teal-500 to-emerald-600',
    icon: 'book',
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
    imageAlt: 'Fixr AI app home screen with a voice button and home services',
    featured: true,
    gradient: 'from-violet-600 to-blue-700',
    icon: 'bot',
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.flagship);
export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
