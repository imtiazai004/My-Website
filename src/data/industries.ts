/**
 * Every field we work in, for /industries. An industry gets its own page only when it has its own
 * problem, demo and questions to show: put the copy in INDUSTRY_PAGES and its id in `page`.
 * Pages that only swap the industry's name count as spam for Google.
 * Say "demo" for a demo. Only finished client projects go in `work`.
 */
export interface Industry {
  id: string;
  name: string;
  /** What usually goes wrong, and what we build for it. */
  problem: string;
  build: string;
  /** Demo slugs from demos.ts. */
  demos: string[];
  /** Finished projects that can be opened. */
  work?: { label: string; href: string }[];
  /** True when /industries/<id> exists. */
  page?: boolean;
}

export const INDUSTRIES: Industry[] = [
  { id: 'hvac', name: 'HVAC, heating and cooling', page: true,
    problem: 'Urgent calls go unanswered and yearly services are forgotten.',
    build: 'Online booking, technician scheduling, quote follow-up and service reminders.',
    demos: ['hvacdesk', 'jobtrack'] },
  { id: 'home-services', name: 'Plumbing, electrical, cleaning and repairs',
    problem: 'Jobs sit in a notebook while customers ask where the technician is.',
    build: 'A job board with technicians, quotes and arrival updates for customers.',
    demos: ['jobtrack', 'callagent'] },
  { id: 'salons', name: 'Salons, barbers and beauty',
    problem: 'Empty chairs from no-shows, and bookings spread over calls and messages.',
    build: 'A website where clients pick a service and a time, with a dashboard for the team.',
    demos: ['salonbook'], work: [{ label: 'Greater Heights Hair', href: '/work/greater-heights-hair' }, { label: 'Sinma', href: '/demos/sinma-3d/' }] },
  { id: 'health', name: 'Clinics, dentists and pharmacies',
    problem: 'Crowded waiting rooms, and patients who forget visits and refills.',
    build: 'Clinic websites, appointment booking, queue tokens and refill reminders.',
    demos: ['clinictoken', 'scriptrefill'], work: [{ label: 'Family Dental', href: '/work/family-dental' }] },
  { id: 'food', name: 'Restaurants, cafes and takeaways',
    problem: 'Orders are missed when the phone and WhatsApp are busy together.',
    build: 'WhatsApp ordering and an assistant that answers from your own menu.',
    demos: ['foodbot'] },
  { id: 'retail', name: 'Shops and online stores',
    problem: 'Refused parcels, late dispatch, expired stock and unclear profit.',
    build: 'Order confirmation, dispatch tools, stock tracking and a daily profit view.',
    demos: ['codconfirm', 'tikfulfill', 'expiryguard', 'profitlens'] },
  { id: 'property', name: 'Property, venues and co-working',
    problem: 'Missed viewings, late rent and double-booked rooms.',
    build: 'Viewing schedules, rent reminders and calendars that lock a taken date.',
    demos: ['viewbook', 'rentguard', 'hallbook', 'leasemind'] },
  { id: 'education-fitness', name: 'Schools, academies and gyms',
    problem: 'Staff chase fees by hand, and members leave without a word.',
    build: 'Fee tracking with reminders, attendance and member follow-up.',
    demos: ['feechaser', 'classflow'] },
  { id: 'automotive', name: 'Car workshops and garages',
    problem: 'Customers forget their service and the bay stays empty.',
    build: 'Vehicle records, service reminders and digital job cards.',
    demos: ['carcare'] },
  { id: 'professional', name: 'Agencies, recruiters, freelancers and firms',
    problem: 'Leads go cold, proposals take days and invoices stay unpaid.',
    build: 'A small CRM, quick proposals, hiring pipelines and invoice reminders.',
    demos: ['leadcrm', 'proposalgen', 'hirepipe', 'invoicechaser'] },
  { id: 'government', name: 'Government and district offices',
    problem: 'Cases get lost between desks and nobody knows who owns them.',
    build: 'Case tracking with a clear owner, alerts and reports.',
    demos: [], work: [{ label: 'District Nerve Center', href: '/work/district-nerve-center' }] },
];

export interface IndustryPageCopy {
  /** Search title, without the brand. */
  title: string;
  description: string;
  h1: string;
  answer: string;
  problems: { problem: string; system: string; detail: string }[];
  includes: string[];
  /** The page's main demo and a 1280x800 screenshot of it. */
  demo: { slug: string; image: string; title: string; text: string };
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const INDUSTRY_PAGES: Record<string, IndustryPageCopy> = {
  hvac: {
    title: 'HVAC Websites With Online Booking and Scheduling',
    description: 'Websites for heating and cooling companies: customers book a visit online, your office assigns a technician, and reminders go out by themselves. Try the demo.',
    h1: 'HVAC websites with online booking and job scheduling',
    answer: 'We build websites for heating, cooling and ventilation companies where a customer describes the problem, picks a time and gets a confirmation. Behind the site, your office sees every visit, assigns a technician, and follows up quotes and yearly services from one board.',
    problems: [
      { problem: 'The heating fails at 9 pm and nobody picks up', system: 'Booking that never closes', detail: 'The customer books on the site or through a chat assistant. Urgent visits go to the top of your board.' },
      { problem: 'Two jobs, one technician, the same hour', system: 'A schedule that blocks clashes', detail: 'A technician who is busy at that hour cannot be given a second job.' },
      { problem: '“When is he coming?”', system: 'Arrival updates', detail: 'The customer gets a message with the technician’s name and the time.' },
      { problem: 'A furnace quote sits for a week with no answer', system: 'Quote follow-up', detail: 'You see how long each quote has waited, and send a polite reminder.' },
      { problem: 'Quiet months in spring and autumn', system: 'Yearly service reminders', detail: 'Customers whose last service was a year ago get a link to book the next one.' },
    ],
    includes: ['Pages for repair, installation and yearly service', 'Pages for the areas you really cover', 'Online booking with an urgent option', 'A board for jobs, technicians and quotes', 'Messages by WhatsApp, SMS or email, as your customers prefer', 'Pages that load fast on a phone and that search engines can read'],
    demo: { slug: 'hvacdesk', image: '/work/hvacdesk.webp', title: 'Book a visit, then run the day', text: 'HVACDesk is our own demo with sample data, not a client’s website. Book a visit as the customer and watch it arrive on the office board, then assign a technician.' },
    steps: [
      { title: 'A free 30-minute call', text: 'You tell us how jobs reach you today and where they get lost.' },
      { title: 'A written fixed price', text: 'You know the full cost and the timeline before any work starts.' },
      { title: 'We build it, you check it', text: 'You try the site with your own services, areas and team before it goes live.' },
      { title: '30 days of free fixes', text: 'You own the code, the design and the data.' },
    ],
    faqs: [
      { q: 'How much does an HVAC website with online booking cost?', a: 'It depends on whether you need the website alone, the website with booking, or the full board for jobs and quotes. After a free 30-minute call you get a written, fixed-price proposal, so you know the full cost before any work starts.' },
      { q: 'How long does it take?', a: 'A landing page takes 1 to 2 weeks. A full web app with booking and a job board usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
      { q: 'We already use ServiceTitan, Housecall Pro or Jobber. Do we need this?', a: 'If it runs your office well, keep it. We can build the website and send customers to its booking page. Your own system makes sense when you pay for parts you never use, or when the way you work does not fit the software.' },
      { q: 'Can customers book an emergency visit?', a: 'Yes. They mark the visit as urgent and it goes to the top of your board. You decide the hours and areas in which urgent visits can be booked.' },
      { q: 'Does it work for plumbing or electrical work too?', a: 'Yes. The same booking and job board works for any company that sends a team out. We change the services, the questions and the messages to fit yours.' },
    ],
  },
};
