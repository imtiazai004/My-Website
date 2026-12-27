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
  { id: 'home-services', name: 'Plumbing, electrical, cleaning and repairs', page: true,
    problem: 'Jobs sit in a notebook while customers ask where the technician is.',
    build: 'A job board with technicians, quotes and arrival updates for customers.',
    demos: ['jobtrack', 'callagent'] },
  { id: 'salons', name: 'Salons, barbers and beauty', page: true,
    problem: 'Empty chairs from no-shows, and bookings spread over calls and messages.',
    build: 'A website where clients pick a service and a time, with a dashboard for the team.',
    demos: ['salonbook'], work: [{ label: 'Greater Heights Hair', href: '/work/greater-heights-hair' }, { label: 'Sinma', href: '/demos/sinma-3d/' }] },
  { id: 'clinics', name: 'Clinics, dentists and pharmacies', page: true,
    problem: 'Crowded waiting rooms, and patients who forget visits and refills.',
    build: 'Clinic websites, appointment booking, queue tokens and refill reminders.',
    demos: ['clinictoken', 'scriptrefill'], work: [{ label: 'Family Dental', href: '/work/family-dental' }] },
  { id: 'food', name: 'Restaurants, cafes and takeaways',
    problem: 'Orders are missed when the phone and WhatsApp are busy together.',
    build: 'WhatsApp ordering and an assistant that answers from your own menu.',
    demos: ['foodbot'] },
  { id: 'online-stores', name: 'Shops and online stores', page: true,
    problem: 'Refused parcels, late dispatch, expired stock and unclear profit.',
    build: 'Order confirmation, dispatch tools, stock tracking and a daily profit view.',
    demos: ['codconfirm', 'tikfulfill', 'expiryguard', 'profitlens'], work: [{ label: 'SellOps', href: '/work#sellops' }] },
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
  /** Heading above the problems. */
  problemsTitle: string;
  problems: { problem: string; system: string; detail: string }[];
  includes: string[];
  /** The page's main demo and a 1280x800 screenshot of it. */
  demo: { slug: string; image: string; title: string; text: string };
  /** A finished project from the same field, shown before the demo. Do not call it a client's unless it is. */
  project?: { to: string; image: string; width: number; height: number; alt: string; title: string; text: string; link: string };
  steps: { title: string; text: string }[];
  related: { label: string; to: string }[];
  faqs: { q: string; a: string }[];
}

/** The first step differs by field; the rest is the same for everyone. */
const steps = (call: string, check: string) => [
  { title: 'A free 30-minute call', text: call },
  { title: 'A written fixed price', text: 'You know the full cost and the timeline before any work starts.' },
  { title: 'We build it, you check it', text: check },
  { title: '30 days of free fixes', text: 'You own the code, the design and the data.' },
];

export const INDUSTRY_PAGES: Record<string, IndustryPageCopy> = {
  hvac: {
    title: 'HVAC Websites With Online Booking and Scheduling',
    description: 'Websites for heating and cooling companies: customers book a visit online, your office assigns a technician, and reminders go out by themselves. Try the demo.',
    h1: 'HVAC websites with online booking and job scheduling',
    answer: 'We build websites for heating, cooling and ventilation companies where a customer describes the problem, picks a time and gets a confirmation. Behind the site, your office sees every visit, assigns a technician, and follows up quotes and yearly services from one board.',
    problemsTitle: 'Where jobs get lost',
    problems: [
      { problem: 'The heating fails at 9 pm and nobody picks up', system: 'Booking that never closes', detail: 'The customer books on the site or through a chat assistant. Urgent visits go to the top of your board.' },
      { problem: 'Two jobs, one technician, the same hour', system: 'A schedule that blocks clashes', detail: 'A technician who is busy at that hour cannot be given a second job.' },
      { problem: '“When is he coming?”', system: 'Arrival updates', detail: 'The customer gets a message with the technician’s name and the time.' },
      { problem: 'A furnace quote sits for a week with no answer', system: 'Quote follow-up', detail: 'You see how long each quote has waited, and send a polite reminder.' },
      { problem: 'Quiet months in spring and autumn', system: 'Yearly service reminders', detail: 'Customers whose last service was a year ago get a link to book the next one.' },
    ],
    includes: ['Pages for repair, installation and yearly service', 'Pages for the areas you really cover', 'Online booking with an urgent option', 'A board for jobs, technicians and quotes', 'Messages by WhatsApp, SMS or email, as your customers prefer', 'Pages that load fast on a phone and that search engines can read'],
    demo: { slug: 'hvacdesk', image: '/work/hvacdesk.webp', title: 'Book a visit, then run the day', text: 'HVACDesk is our own demo with sample data, not a client’s website. Book a visit as the customer and watch it arrive on the office board, then assign a technician.' },
    steps: steps('You tell us how jobs reach you today and where they get lost.', 'You try the site with your own services, areas and team before it goes live.'),
    related: [
      { label: 'Websites with a complete booking system', to: '/services/websites' },
      { label: 'Booking, reminder and payment systems', to: '/services/automation' },
      { label: 'The plumber who shows up late loses twice', to: '/blog/home-service-job-scheduling-chaos' },
      { label: 'How to stop losing missed calls', to: '/blog/ai-voice-receptionist-missed-calls' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
    faqs: [
      { q: 'How much does an HVAC website with online booking cost?', a: 'It depends on whether you need the website alone, the website with booking, or the full board for jobs and quotes. After a free 30-minute call you get a written, fixed-price proposal, so you know the full cost before any work starts.' },
      { q: 'How long does it take?', a: 'A landing page takes 1 to 2 weeks. A full web app with booking and a job board usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
      { q: 'We already use ServiceTitan, Housecall Pro or Jobber. Do we need this?', a: 'If it runs your office well, keep it. We can build the website and send customers to its booking page. Your own system makes sense when you pay for parts you never use, or when the way you work does not fit the software.' },
      { q: 'Can customers book an emergency visit?', a: 'Yes. They mark the visit as urgent and it goes to the top of your board. You decide the hours and areas in which urgent visits can be booked.' },
      { q: 'Does it work for plumbing or electrical work too?', a: 'Yes. The same booking and job board works for any company that sends a team out. We change the services, the questions and the messages to fit yours.' },
    ],
  },
  salons: {
    title: 'Salon Websites With Online Booking',
    description: 'Websites for hair salons, barbers, nail and beauty studios: clients pick a service, a stylist and a time, and you run the day from one calendar.',
    h1: 'Salon websites with online booking',
    answer: 'We build websites for hair salons, barbers, nail bars and beauty studios where a client sees the price, picks a stylist and books a time without calling. Behind the site you get one calendar for the whole team, with client history, reminders and earnings.',
    problemsTitle: 'Where bookings slip away',
    problems: [
      { problem: 'A client writes at 11 pm and gets an answer at noon', system: 'Booking that never closes', detail: 'They choose the service, the day and the time on your site while they still want it.' },
      { problem: 'Two clients arrive for the same chair', system: 'Times that lock', detail: 'Once a time is taken it disappears for everyone else, and a long service blocks all the hours it needs.' },
      { problem: '“How much is it, and how long will it take?”', system: 'A page for each service', detail: 'Starting price, length of the visit and what to expect, so you stop typing the same answer.' },
      { problem: 'The chair is empty and nobody cancelled', system: 'Reminders and deposits', detail: 'A message the day before with an easy way to change the time, and a deposit for long services if you want one.' },
      { problem: 'A stylist leaves, and the client list leaves too', system: 'Client history that stays with you', detail: 'Visits, notes and photos are kept in your own dashboard, for signed-in staff only.' },
    ],
    includes: ['A page for each service, with its starting price', 'Booking by service, stylist and time, with no account to create', 'A calendar with a colour for each member of the team', 'Prices, offers and opening hours you change yourself', 'Reminders by WhatsApp, SMS or email', 'Earnings, busiest days and no-shows on one screen'],
    project: { to: '/work/greater-heights-hair', image: '/work/greater-heights.webp', width: 1400, height: 884, alt: 'Home page of the Greater Heights Hair website with a Book an appointment button', title: 'A finished salon: Greater Heights Hair', text: 'A hair salon in Tooting, London. Clients pick a braid style, see its starting price and ask for a time. The stylist confirms, suggests another time or declines from the salon’s own dashboard.', link: 'See how we built it' },
    demo: { slug: 'salonbook', image: '/work/salonbook.webp', title: 'Book a chair, then switch to the owner', text: 'SalonBook is our own demo with sample data, not a client’s website. Book a service as the client, then open the owner view to see the day’s appointments and each client’s history.' },
    steps: steps('You tell us your services, your team and how clients book today.', 'You try the site with your own services, prices and stylists before it goes live.'),
    related: [
      { label: 'Websites with a complete booking system', to: '/services/websites' },
      { label: 'Booking, reminder and payment systems', to: '/services/automation' },
      { label: 'How to reduce no-shows in a salon', to: '/blog/salon-empty-chair' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
    faqs: [
      { q: 'How much does a salon website with online booking cost?', a: 'It depends on whether you need the website alone, the website with booking, or the full dashboard for a team. After a free 30-minute call you get a written, fixed-price proposal, so you know the full cost before any work starts.' },
      { q: 'We already use Fresha, Booksy or Treatwell. Do we need our own website?', a: 'If the app brings you new clients and suits your salon, keep it. We can build the website and link its Book button to the app. Your own booking system makes sense when your services do not fit the app, or when you want the client list and the design to be yours.' },
      { q: 'How long does it take?', a: 'A landing page takes 1 to 2 weeks. A website with a full booking system usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
      { q: 'Can I approve each booking myself?', a: 'Yes. Bookings can be confirmed at once, or wait until you accept them, suggest another time or decline. Greater Heights Hair works the second way.' },
      { q: 'Can clients pay a deposit when they book?', a: 'Yes, if you want it. You decide which services need a deposit and how much notice a client must give to get it back.' },
      { q: 'Does it suit a barber or someone who works alone?', a: 'Yes. With one chair the site is simpler: your services, your free times and a reminder. More staff can be added later.' },
    ],
  },
  clinics: {
    title: 'Clinic and Dental Websites With Appointment Booking',
    description: 'Websites for clinics and dentists: clear treatment pages, appointment requests at any hour, reminders and queue tokens. See a finished dental project.',
    h1: 'Clinic and dental websites with appointment booking',
    answer: 'We build websites for dentists, clinics and medical practices that explain each treatment in plain words and let patients ask for an appointment at any hour. For busy waiting rooms we add queue tokens, and for missed visits we add reminders.',
    problemsTitle: 'Where patients give up',
    problems: [
      { problem: 'A patient is afraid of the treatment and says nothing', system: 'Pages that explain', detail: 'Each treatment has its own page: what happens, step by step, and what to expect afterwards.' },
      { problem: 'Reception cannot pick up every call', system: 'Requests at any hour', detail: 'The patient leaves a name, a number and a preferred day. Your team confirms the time.' },
      { problem: 'A full waiting room and nobody knows who is next', system: 'Queue tokens', detail: 'Patients see their number and an estimated wait on their phone, and get a message when their turn is near.' },
      { problem: 'The patient forgot', system: 'Appointment reminders', detail: 'A short message before the visit, with an easy way to change the time and no medical details in it.' },
      { problem: 'The same five questions all day', system: 'An assistant for simple questions', detail: 'It answers about hours, location and booking. Medical questions go to your team.' },
    ],
    includes: ['A page for each treatment', 'Profiles of your doctors or dentists, with their qualifications', 'Appointment requests, or a calendar with free times', 'Queue tokens for walk-in clinics', 'Reminders by WhatsApp, SMS or email', 'Text that is easy to read on a phone and for search engines'],
    project: { to: '/work/family-dental', image: '/work/dental-classic.webp', width: 1100, height: 688, alt: 'Home page of the Family Dental website with booking and call buttons', title: 'A finished clinic: Family Dental', text: 'A dental clinic in Peshawar with two websites. One opens up a tooth in 3D, the other is a fast classic site with a page for each of 15 treatments. Both have a booking assistant.', link: 'See how we built it' },
    demo: { slug: 'clinictoken', image: '/work/clinictoken.webp', title: 'Take a token, then call the next patient', text: 'ClinicToken is our own demo with sample data, not a client’s system. Take a token as the patient, then switch to the doctor and watch the queue move.' },
    steps: steps('You tell us how patients reach you, how they book and where they wait.', 'Your team checks every treatment page and tries the booking before it goes live. Medical text is published only after you approve it.'),
    related: [
      { label: 'Websites with a complete booking system', to: '/services/websites' },
      { label: 'AI assistants that answer and book', to: '/services/ai-assistants' },
      { label: 'How to reduce patient waiting time in a clinic', to: '/blog/clinic-patient-token-queues' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
    faqs: [
      { q: 'How much does a clinic or dental website cost?', a: 'It depends on the number of treatment pages and on whether you need appointment requests, a live calendar or queue tokens. After a free 30-minute call you get a written, fixed-price proposal, so you know the full cost before any work starts.' },
      { q: 'What must a dental practice website show in the UK?', a: 'The General Dental Council asks for the practice’s name and address, its phone and email, the GDC’s contact details or a link to its site, the complaints procedure and the date the site was last updated. For each dental professional named, it asks for the qualification, the country it comes from and the GDC number. We build a place for each of these. Your practice checks the final text against the current GDC guidance.' },
      { q: 'We already use practice management software. Can we keep it?', a: 'Yes. If your software has an online booking page, the website can send patients there. If it has none, requests can come to your team by email, WhatsApp or a simple dashboard.' },
      { q: 'What happens to patient information?', a: 'The booking form asks only for what a visit needs, such as a name, a number and a preferred day. Medical details stay out of messages. Before we build, we agree with you what is stored, where, and who can see it, because the rules differ from country to country.' },
      { q: 'Does the assistant give medical advice?', a: 'No. It books visits and answers questions about the clinic, such as hours and location. Medical questions are passed to your team.' },
      { q: 'How long does it take?', a: 'A landing page takes 1 to 2 weeks. A website with a full booking system usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
    ],
  },
  'home-services': {
    title: 'Websites for Plumbers, Electricians and Cleaners',
    description: 'Websites for home service companies: customers send a photo and pick a time, you give the job to a technician, and they get an arrival message.',
    h1: 'Websites and job scheduling for home service companies',
    answer: 'We build websites for plumbers, electricians, cleaners, handymen and repair companies where a customer describes the job, adds a photo and asks for a time. Behind the site, one board shows every job, who is doing it and which quotes are still open.',
    problemsTitle: 'Where the day goes wrong',
    problems: [
      { problem: 'You are under a sink and the phone rings', system: 'Requests without a call', detail: 'The customer writes what is wrong, adds a photo and leaves an address. You read it when your hands are free.' },
      { problem: 'You drive across town for a job you do not do', system: 'Questions before the visit', detail: 'The form asks for the kind of work, the area and the size, so you know what you are saying yes to.' },
      { problem: '“Is the plumber still coming?”', system: 'On-the-way messages', detail: 'One tap tells the customer who is coming and when to expect them.' },
      { problem: 'The quote is in your head, or on the back of a receipt', system: 'Quotes on one list', detail: 'Written quotes, how long each has waited, and a reminder to the customer who has not answered.' },
      { problem: 'A weekly clean is typed into the calendar again and again', system: 'Repeat visits', detail: 'Set the day once, and every later visit appears on the board with the same team and notes.' },
    ],
    includes: ['A page for each kind of work you take on', 'Pages for the areas you really cover', 'A request form with photos', 'A job board for the office and for phones on the road', 'A place for your licences, insurance and reviews', 'A call button that is always in reach on a phone'],
    demo: { slug: 'jobtrack', image: '/work/jobtrack.webp', title: 'Run a plumber’s day', text: 'JobTrack is our own demo with sample data, not a client’s system. Accept a job, send the customer an arrival update and mark the work as done.' },
    steps: steps('You tell us which jobs you want more of, and how they reach you now.', 'You and one technician try it on your phones with real kinds of jobs before it goes live.'),
    related: [
      { label: 'HVAC websites with online booking', to: '/industries/hvac' },
      { label: 'Custom web, mobile and desktop apps', to: '/services/custom-apps' },
      { label: 'The plumber who shows up late loses twice', to: '/blog/home-service-job-scheduling-chaos' },
      { label: 'How to stop losing missed calls', to: '/blog/ai-voice-receptionist-missed-calls' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
    faqs: [
      { q: 'How much does a website for a plumber or electrician cost?', a: 'It depends on whether you need the website alone, the website with a request form, or the full job board for a team. After a free 30-minute call you get a written, fixed-price proposal, so you know the full cost before any work starts.' },
      { q: 'I work alone. Do I need a job board?', a: 'Probably not at first. A clear website with your work, your area, your reviews and a request form with photos is enough for one person. The board can be added when you hire.' },
      { q: 'We already use Jobber or Tradify. Can we keep it?', a: 'Yes. If it suits your team, keep it, and we build the website that brings requests to it. Your own system makes sense when the way you work does not fit the software.' },
      { q: 'Do I need a page for every town?', a: 'Only for places where you really work and have something to show, such as finished jobs or reviews from there. Copies of one page with a different town name do not help customers, and Google can treat them as spam.' },
      { q: 'Can cleaning companies use it for regular visits?', a: 'Yes. Weekly and monthly visits can repeat by themselves, with the same team, the notes for each home and a message to the customer the day before.' },
      { q: 'How long does it take?', a: 'A landing page takes 1 to 2 weeks. A full web app with a job board usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
    ],
  },
  'online-stores': {
    title: 'Online Store Websites With Stock and Order Tools',
    description: 'Websites for shops and online stores: products customers can find and order, stock that stays correct, and a daily view of real profit. Try the demos.',
    h1: 'Online store websites with stock and order tools',
    answer: 'We build websites for shops and online sellers where customers find a product, see if it is in stock and order it. Behind the store we add what the ready-made platforms leave to you: order checks before dispatch, stock and expiry alerts, and the profit left after every cost.',
    problemsTitle: 'Where the profit leaks',
    problems: [
      { problem: 'The website says it is in stock, the shelf says no', system: 'One stock count', detail: 'A sale in the shop and a sale online reduce the same number.' },
      { problem: 'The parcel comes back unopened', system: 'Order checks before dispatch', detail: 'Cash-on-delivery orders are confirmed by message first, and repeat orders from one number are flagged.' },
      { problem: '“Where is my order?”', system: 'Order updates', detail: 'Customers get the status and the tracking link without asking.' },
      { problem: 'Stock expires at the back of the shelf', system: 'Expiry alerts', detail: 'You see which batches run out of time first, while there is still time to discount them.' },
      { problem: 'Sales went up and the bank balance did not', system: 'Real daily profit', detail: 'Product cost, fees, delivery, wages and rent come off before you see the number.' },
    ],
    includes: ['Product and category pages that search engines can read', 'Checkout with a payment provider that works in your country', 'Cash on delivery, if your customers expect it', 'One list of orders from your website and marketplaces', 'Stock, expiry and low-stock alerts', 'A profit view you can check on a phone'],
    project: { to: '/work#sellops', image: '/work/sellops.webp', width: 1500, height: 938, alt: 'SellOps dashboard with revenue, creators, invoices and payroll, filled with sample data', title: 'A finished system for sellers: SellOps', text: 'One login for TikTok Shop agencies and Etsy sellers: revenue, creators, invoices and payroll on one side, product research and listing drafts on the other. The screen shows sample data.', link: 'See it in our projects' },
    demo: { slug: 'codconfirm', image: '/work/codconfirm.webp', title: 'Confirm an order before you pack it', text: 'CODConfirm is our own demo with sample data, not a client’s store. Create a cash-on-delivery order, answer as the customer and watch the seller’s screen change.' },
    steps: steps('You tell us what you sell, where you sell it and what goes wrong after the order.', 'You place test orders with your own products before the store goes live.'),
    related: [
      { label: 'E-commerce and TikTok Shop tools', to: '/services/ecommerce' },
      { label: 'Our profit dashboard for Shopify, Amazon, eBay and TikTok Shop (prototype)', to: '/work#pnl-dashboard' },
      { label: 'How to reduce cash-on-delivery returns', to: '/blog/unconfirmed-cod-orders' },
      { label: 'Why customers keep asking “Where is my order?”', to: '/blog/wismo-most-expensive-sentence' },
      { label: 'Is your shop really making a profit?', to: '/blog/shopkeeper-real-profit' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
    faqs: [
      { q: 'How much does an online store website cost?', a: 'It depends on the number of products, the payment methods and whether you need stock or profit tools behind the store. After a free 30-minute call you get a written, fixed-price proposal, so you know the full cost before any work starts.' },
      { q: 'Should I use Shopify or have my own store built?', a: 'If you sell standard products and the monthly fee is not a problem, Shopify is a quick and good start, and we can build the missing tools beside it. A store of your own makes sense when your prices, stock or order steps do not fit a ready-made platform.' },
      { q: 'I have a shop, not an online store. Is this for me?', a: 'Yes. Many shops start with a simple website that shows products, prices and opening hours, and take orders by message. Stock, expiry and profit tools work without selling online.' },
      { q: 'Can it bring orders from TikTok Shop or a marketplace into one place?', a: 'Usually yes, when the marketplace gives sellers’ software access to orders. We check this for your account and country before we quote.' },
      { q: 'How do you reduce refused cash-on-delivery parcels?', a: 'The customer gets a message to confirm, change or cancel before the parcel is packed. Orders with no answer wait for you, so you do not pay to ship them.' },
      { q: 'How long does it take?', a: 'A landing page takes 1 to 2 weeks. A full store with stock or order tools usually takes 4 to 8 weeks. You get a detailed timeline before work begins.' },
    ],
  },
};
