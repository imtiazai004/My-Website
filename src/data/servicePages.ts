/**
 * Extra copy for each /services/<id> page. The base facts (label, description,
 * examples) come from services.ts; this file adds the page's search title, a
 * direct answer, what is included and the questions people ask.
 * Everything here must match what we already state elsewhere on the site.
 */
export interface ServicePageCopy {
  title: string;
  /** Meta description, up to 160 characters. */
  description: string;
  h1: string;
  answer: string;
  includes: string[];
  demos: string[];
  /** What makes this service cost more or less. No figures: Imtiaz does not publish prices. */
  price: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

const PRICE = 'You agree one written, fixed price before any work starts, after a free 30-minute call.';

export const SERVICE_PAGES: Record<string, ServicePageCopy> = {
  'ai-assistants': {
    title: 'WhatsApp AI Assistant for Business',
    description: 'An AI assistant that answers WhatsApp and website chats from your own prices and policies, day and night, in English or Urdu. Try three live demos first.',
    h1: 'WhatsApp and website AI assistants',
    answer: 'A WhatsApp AI assistant answers your customers from your own prices, timings and policies, day and night. It takes orders and bookings, replies in English or Urdu, and hands the chat to a person when a question needs one.',
    includes: ['Answers trained on your prices, timings and policies', 'WhatsApp and website chat from the same assistant', 'Orders and bookings taken inside the conversation', 'Handover to a person when it should not answer alone', 'English and Urdu replies'],
    demos: ['bizbot', 'foodbot', 'supportai'],
    price: [
      { title: 'What it has to know', text: 'Opening hours and a price list are quick to set up. Hundreds of products or detailed policies take longer.' },
      { title: 'What it has to do', text: 'Answering questions is the smallest job. Taking orders, booking times or checking stock adds work.' },
      { title: 'Where it answers', text: 'Your website, WhatsApp or both. Meta charges for some WhatsApp messages, and that fee goes to Meta, not to us.' },
    ],
    faqs: [
      { q: 'How much does a WhatsApp AI assistant cost?', a: `It depends on how much the assistant must know, what it has to do and whether it answers on WhatsApp, your website or both. ${PRICE}` },
      { q: 'What does the assistant answer from?', a: 'Only from the business information you give it: your menu or price list, opening hours, delivery areas and policies. When something is outside that, it passes the chat to a person.' },
      { q: 'Can I try one before I pay?', a: 'Yes. BizBot, FoodBot and SupportAI are live demos you can open now, and we can show you which one is closest to your business.' },
    ],
  },
  automation: {
    title: 'Booking and Payment Reminder Systems for Small Business',
    description: 'Online booking without double bookings, plus automatic WhatsApp reminders for appointments, fees, rent and invoices. Try six working demos before you pay.',
    h1: 'Booking, reminder and payment systems',
    answer: 'A booking and reminder system locks each slot so nobody is booked twice, then sends WhatsApp reminders for appointments, fees, rent and invoices by itself. A dashboard shows who is coming and who has paid.',
    includes: ['Appointments without double bookings', 'Digital queue tokens for walk-in clinics', 'WhatsApp reminders for fees, rent, invoices and refills', 'A live list of who has paid and who has not', 'Client history in one place'],
    demos: ['salonbook', 'clinictoken', 'feechaser', 'rentguard', 'invoicechaser', 'scriptrefill'],
    price: [
      { title: 'What people book', text: 'One person with one diary is simple. Several staff, rooms or branches need more rules.' },
      { title: 'Which messages go out', text: 'A single reminder is quick. Payment follow-ups and replies that change the booking take more work.' },
      { title: 'What it connects to', text: 'A system that stands alone costs less than one tied to your website, payments or existing software.' },
    ],
    faqs: [
      { q: 'How much does a booking system cost?', a: `It depends on how many people or rooms can be booked, which messages go out and what the system connects to. ${PRICE}` },
      { q: 'Which businesses is this for?', a: 'Any business that books time, sends a team out or collects regular payments. HVAC and plumbing companies, salons, clinics, pharmacies, schools, landlords and workshops are common examples.' },
      { q: 'How long does it take to build?', a: 'A full web app usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
    ],
  },
  ecommerce: {
    title: 'COD Confirmation and TikTok Shop Tools for Sellers',
    description: 'Tools that confirm cash-on-delivery orders on WhatsApp before you ship, fulfil TikTok Shop orders and run several shops from one dashboard. Live demos.',
    h1: 'E-commerce and TikTok Shop tools',
    answer: 'We build tools that confirm cash-on-delivery orders on WhatsApp before they ship, fulfil TikTok Shop orders automatically and bring several shops into one dashboard. The aim is fewer refused parcels and faster dispatch.',
    includes: ['WhatsApp confirmation for every cash-on-delivery order', 'TikTok Shop orders pulled in, labelled and tracked', 'One dashboard for several shops', 'Order-status replies for customers', 'Profit view after fees and returns'],
    demos: ['codconfirm', 'tikfulfill', 'shopconsole', 'profitlens'],
    price: [
      { title: 'How many shops and channels', text: 'One store is the simplest case. Each marketplace or courier we connect adds work.' },
      { title: 'How much runs by itself', text: 'Confirming orders is a small start. Labels, stock and profit can be added when you need them.' },
      { title: 'What your accounts allow', text: 'Some marketplaces give software full access to orders, others do not. We check this before we quote.' },
    ],
    faqs: [
      { q: 'How does COD confirmation reduce refused parcels?', a: 'The customer gets a WhatsApp message to confirm, change or cancel the order before you pack it. Fake and impulse orders are caught before you pay for shipping.' },
      { q: 'Who is this for?', a: 'Online sellers taking cash-on-delivery orders, and TikTok Shop sellers and agencies.' },
      { q: 'How much do these tools cost?', a: `It depends on how many shops, marketplaces and couriers we connect, and how much should run by itself. You can start with order confirmation alone. ${PRICE}` },
    ],
  },
  'custom-apps': {
    title: 'Custom Web, Mobile and Desktop App Development',
    description: 'CRMs, digital khata, dashboards, school systems and offline Windows tools, built around how you work. Fixed price, and you own 100% of the code.',
    h1: 'Custom web, mobile and desktop apps',
    answer: 'We build software around how your business already works: CRMs, digital khata, profit dashboards, school management and offline Windows tools. You own 100% of the code, designs and data when it is done.',
    includes: ['Web apps in React and TypeScript', 'Mobile apps in Flutter', 'Windows apps that work without internet', 'Your existing system reviewed, repaired or extended', 'Full ownership of code, designs and assets'],
    demos: ['khatabook', 'leadcrm', 'classflow', 'jobtrack', 'expiryguard', 'hirepipe'],
    price: [
      { title: 'How many people use it', text: 'One owner with one screen is simple. Different roles, each with their own view, take longer.' },
      { title: 'Where it runs', text: 'A web app is usually the lightest choice. Mobile apps and Windows apps that work offline add work.' },
      { title: 'What already exists', text: 'Records to move, or an older app to repair, need a review first, so the price rests on facts.' },
    ],
    faqs: [
      { q: 'How long does a custom app take?', a: 'A full web app usually takes 4 to 8 weeks and larger systems 3 to 6 months. You get a detailed timeline before work begins.' },
      { q: 'Can you work on an app someone else built?', a: 'Yes. We start with a technical review to find the risks, then repair or extend the existing code.' },
      { q: 'How much does a custom app cost?', a: `It depends on how many people use it, whether it runs on the web, phones or Windows, and what has to be moved from your current system. ${PRICE}` },
    ],
  },
  websites: {
    title: 'Business Websites With Booking Systems',
    description: 'Business websites with a complete booking system inside: services, prices, online booking and WhatsApp confirmation. See two finished websites and a demo.',
    h1: 'Websites with a complete booking system',
    answer: 'We build business websites that do the work, not just show pages. Customers see your services and prices, choose a time and book online, and get a confirmation on WhatsApp. We also build 3D sites that visitors explore by scrolling.',
    includes: ['Service pages written for the questions customers search', 'Online booking with a WhatsApp confirmation', 'A dashboard for your bookings and clients, if you need one', 'Pages that search engines and AI assistants can read', 'Fast loading on phones', '3D scroll design when it suits the business'],
    demos: ['salonbook', 'clinictoken', 'viewbook'],
    price: [
      { title: 'How many pages you need', text: 'A one-page site is the smallest job. A page for each service or treatment adds writing and design.' },
      { title: 'What happens when someone books', text: 'A request form is simple. Live free times and a dashboard for your team are a system of their own.' },
      { title: 'How it looks and moves', text: 'A clean, fast design costs less than a 3D site that visitors explore by scrolling.' },
    ],
    faqs: [
      { q: 'Does the website include a booking system?', a: 'Yes, when you need one. Customers book a time on the site and get a WhatsApp confirmation, and we can add a dashboard where you manage bookings, clients and reminders. SalonBook is a live demo of that side.' },
      { q: 'How long does a business website take?', a: 'A landing page takes 1 to 2 weeks. A larger site with booking takes longer, and you get the timeline before work begins.' },
      { q: 'Will a 3D website be slow?', a: 'It is heavier than a simple site. That is why we also build a lighter classic version, as we did for Family Dental and Sinma, and help you choose.' },
      { q: 'How much does a website with a booking system cost?', a: `It depends on the number of pages, on whether you need a request form or live free times with a dashboard, and on the design. ${PRICE}` },
    ],
  },
  'government-systems': {
    title: 'Government and Office Case Tracking Systems',
    description: 'Case tracking for district and government offices: every case logged once, sent to the right officer on WhatsApp and escalated if nobody responds.',
    h1: 'Government and office systems',
    answer: 'We build coordination and tracking systems for district offices. Every case is logged once, sent to the right officer on WhatsApp and tracked until it is closed. We built the District Nerve Center for three districts of Khyber Pakhtunkhwa: Bajaur, Dir Lower and Bannu.',
    includes: ['Every case logged once with a clear owner', 'WhatsApp alerts to the responsible officer', 'Automatic escalation when nobody responds in time', 'One command view of all open cases', 'Response-time reports to download'],
    demos: [],
    price: [
      { title: 'How many offices take part', text: 'One control room is the starting point. Each department with its own officers and duties adds work.' },
      { title: 'How cases move', text: 'Logging and assigning is the core. Escalation rules, public complaints and reports come on top.' },
      { title: 'Where it runs', text: 'Your own server or a hosted one, and how staff sign in, both change the work.' },
    ],
    faqs: [
      { q: 'Is there a system like this in use today?', a: 'Yes. The District Nerve Center coordinates emergencies for the district control rooms of Bajaur and Dir Lower in Khyber Pakhtunkhwa. It is private, so ask us for a walkthrough.' },
      { q: 'How long does a system like this take?', a: 'Larger systems take 3 to 6 months. You get a detailed timeline before work begins.' },
      { q: 'Do you sign an NDA?', a: 'Yes. We sign an NDA before any confidential discussion, and the contract assigns 100% of the code and designs to you.' },
    ],
  },
};
