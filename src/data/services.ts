/**
 * The services we actually deliver, each backed by a live demo or a shipped
 * project. Used by the Services section, the navbar, the homepage
 * structured data and llms.txt — keep them in sync by editing only here.
 */

export interface Service {
  id: string;
  /** Short tab label. */
  name: string;
  /** Full service name. */
  label: string;
  icon: 'bot' | 'bell' | 'cart' | 'app' | 'globe' | 'landmark';
  /** Accent colour. */
  color: string;
  tagline: string;
  description: string;
  /** Who it is for, in plain words. */
  forWho: string;
  /** Proof: demo slugs (public/demos/<slug>) or project slugs. */
  examples: { label: string; href: string }[];
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'websites',
    name: 'Websites',
    label: 'Websites with a complete booking system',
    icon: 'globe',
    color: '#06b6d4',
    tagline: 'Not just pages: customers book, you manage it all.',
    description:
      'More than pages. Customers see your services and prices, pick a time and book on the site, and the confirmation goes out on WhatsApp. Want to stand out? We also build 3D scroll websites.',
    forWho: 'Any business that needs to be found, trusted and booked online, from HVAC and home services to clinics, salons, law firms and gyms.',
    examples: [
      { label: 'Greater Heights Hair', href: '/demos/greater-heights/' },
      { label: 'Sinma salon website', href: '/demos/sinma-3d/' },
      { label: '3D dental website', href: '/demos/family-dental/' },
      { label: 'SalonBook booking demo', href: '/demos/salonbook' },
      { label: 'Website demos', href: '/demos' },
    ],
    tags: ['React', 'Three.js', 'SEO'],
  },
  {
    id: 'automation',
    name: 'Automation',
    label: 'Booking, reminder & payment-collection systems',
    icon: 'bell',
    color: '#1a7fe6',
    tagline: 'The system remembers, so your staff don’t have to.',
    description:
      'Appointments without double bookings, digital queue tokens, and automatic WhatsApp reminders for fees, rent, invoices, refills and services — with a dashboard that shows who has paid.',
    forWho: 'Any business that books time, sends a team out or collects regular payments: HVAC, plumbing, clinics, salons, schools, landlords, workshops and more.',
    examples: [
      { label: 'SalonBook demo', href: '/demos/salonbook' },
      { label: 'ClinicToken demo', href: '/demos/clinictoken' },
      { label: 'FeeChaser demo', href: '/demos/feechaser' },
    ],
    tags: ['WhatsApp reminders', 'Dashboards', 'Payments'],
  },
  {
    id: 'ai-assistants',
    name: 'AI assistants',
    label: 'WhatsApp & website AI assistants',
    icon: 'bot',
    color: '#a855f7',
    tagline: 'Every message answered — even at midnight.',
    description:
      'An AI assistant trained on your prices, timings and policies answers customers on WhatsApp and your website, takes orders and bookings, and hands the conversation to a person when it should.',
    forWho: 'Any business that loses customers to unanswered messages, from restaurants and online stores to home services, clinics and salons.',
    examples: [
      { label: 'BizBot demo', href: '/demos/bizbot' },
      { label: 'FoodBot demo', href: '/demos/foodbot' },
      { label: 'SupportAI demo', href: '/demos/supportai' },
    ],
    tags: ['Gemini', 'Claude', 'WhatsApp Business'],
  },
  {
    id: 'custom-apps',
    name: 'Custom apps',
    label: 'Custom web, mobile & desktop apps',
    icon: 'app',
    color: '#10b981',
    tagline: 'Software shaped around how your business already works.',
    description:
      'CRMs, digital khata and profit dashboards, school management and offline Windows tools — built for your workflow, with your data in your hands.',
    forWho: 'Businesses in any industry that have outgrown notebooks, spreadsheets and WhatsApp groups.',
    examples: [
      { label: 'KhataBook demo', href: '/demos/khatabook' },
      { label: 'LeadCRM demo', href: '/demos/leadcrm' },
      { label: 'All projects', href: '/work' },
    ],
    tags: ['React', 'Flutter', 'Python', 'PostgreSQL'],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    label: 'E-commerce & TikTok Shop tools',
    icon: 'cart',
    color: '#FF9900',
    tagline: 'Fewer refused parcels, faster dispatch, one dashboard.',
    description:
      'COD order confirmation, automatic TikTok Shop fulfilment, one dashboard for several shops, order-status bots and product research — the tools online sellers need once orders start piling up.',
    forWho: 'Online sellers taking cash-on-delivery orders, and TikTok Shop sellers and agencies.',
    examples: [
      { label: 'CODConfirm demo', href: '/demos/codconfirm' },
      { label: 'TikFulfill demo', href: '/demos/tikfulfill' },
      { label: 'ShopConsole demo', href: '/demos/shopconsole' },
    ],
    tags: ['TikTok Shop', 'COD', 'Order tracking'],
  },
  {
    id: 'government-systems',
    name: 'Office systems',
    label: 'Government & office systems',
    icon: 'landmark',
    color: '#f43f5e',
    tagline: 'One record, clear ownership, nothing lost between desks.',
    description:
      'Emergency coordination, file tracking and reporting systems for district offices — every case logged once, routed to the right officer, and tracked until it is closed.',
    forWho: 'District administrations, control rooms and government departments.',
    examples: [{ label: 'District Nerve Center', href: '/work/district-nerve-center' }],
    tags: ['PostgreSQL', 'WhatsApp alerts', 'Audit trails'],
  },
];
