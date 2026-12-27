/**
 * The full story of a finished project, at /work/<slug>.
 * Say only what the project's own code, its live site or the owner confirms. No results or numbers
 * from clients, no build times we have not recorded. Government screens: sample data only, no names.
 */
export interface CaseShot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  /** Search title, without the brand. */
  title: string;
  description: string;
  h1: string;
  answer: string;
  /** Short facts beside the opening text. */
  facts: { label: string; value: string }[];
  problem: string[];
  built: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  shots: CaseShot[];
  shotsNote?: string;
  madeWith: string;
  /** Replaces "led this project from the first call to the launch" where there was no launch. */
  led?: string;
  quote?: { text: string; name: string; role: string };
  faqs: { q: string; a: string }[];
  open: { label: string; href: string }[];
  /** Entries of projects.ts told on this page. */
  projects: string[];
  related: { label: string; to: string }[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  'greater-heights-hair': {
    title: 'Salon Website With Booking System: Greater Heights Hair',
    description: 'How we built a hair salon website where clients pick a style, a day and a free time, and the salon confirms from its own dashboard. See every screen.',
    h1: 'Greater Heights Hair: a salon website with its own booking system',
    answer: 'Greater Heights Hair is an Afro-Caribbean hair salon in Tooting, London. We built its website, the booking form and the dashboard behind it. A client picks a style, a day and a time without making an account, and the salon confirms it and runs the day from one place.',
    facts: [
      { label: 'Client', value: 'Hair salon in Tooting, London' },
      { label: 'What we built', value: 'Website, booking system and salon dashboard' },
      { label: 'Where it stands', value: 'Live' },
    ],
    problem: [
      'Braids, twists and weaves take hours, so one wrong booking costs a large part of the day. The client also needs to know the starting price and the hair length to choose before she asks for a time.',
      'So the site had to answer those questions first, take the request in a few taps, and leave the final word on every appointment with the stylist.',
    ],
    built: [
      { title: 'A page for each popular style', text: 'Ghana braids, single plaits, kinky twist and more, each with its starting price, what to expect and a button to book it.' },
      { title: 'Booking in three short steps', text: 'Service, day, details. No account, no app and nothing to pay online. Free times can be shown on the site.' },
      { title: 'A calendar for the whole team', text: 'Day and week views, a colour for each stylist, and bookings that can be dragged to a new time.' },
      { title: 'Client profiles', text: 'Past visits, notes, a "take care" warning and photos, visible only to signed-in staff.' },
      { title: 'Prices the salon changes itself', text: 'Services, prices, offers, opening hours and days off are edited in the dashboard and show on the site without us.' },
      { title: 'Earnings and no-shows', text: 'What was earned, the average spend, the busiest days and the share of clients who did not come.' },
    ],
    stepsTitle: 'What happens to one booking',
    steps: [
      { title: 'The client asks for a time', text: 'She picks the style, the day and the length she wants, and leaves her first name and mobile number.' },
      { title: 'The request reaches the salon', text: 'It appears in the dashboard, and phones with notifications turned on get an alert.' },
      { title: 'The stylist decides', text: 'Confirm, suggest another time or decline. A wrong tap can be undone for 15 minutes.' },
      { title: 'The client hears back on WhatsApp', text: 'The dashboard writes the confirmation, ready to send from WhatsApp. The day before, it lists the reminders.' },
      { title: 'The visit is closed', text: 'The amount paid is saved, and it goes straight into the earnings page.' },
    ],
    shots: [
      { src: '/work/greater-heights.webp', width: 1400, height: 884, alt: 'Greater Heights Hair home page with a woman with braided hair and a Book an appointment button', caption: 'The website clients see' },
      { src: '/work/greater-heights-booking.webp', width: 1300, height: 812, alt: 'Booking window with braids, twists and wigs, each with its starting price', caption: 'Step one of three: choose a style and see its price' },
      { src: '/work/greater-heights-dashboard.webp', width: 1300, height: 812, alt: 'Salon dashboard with booking requests waiting to be confirmed', caption: 'Requests waiting for the salon' },
      { src: '/work/greater-heights-calendar.webp', width: 1300, height: 812, alt: 'Week calendar with bookings in a different colour for each stylist', caption: 'The week, with a colour for each stylist' },
      { src: '/work/greater-heights-insights.webp', width: 1300, height: 812, alt: 'Insights page with earnings, visits, average spend and no-show rate, filled with sample data', caption: 'Earnings and no-shows' },
    ],
    shotsNote: 'The dashboard screens show made-up names and amounts, not the salon’s own data.',
    madeWith: 'A fast HTML website, serverless functions on Netlify for the booking logic, and a dashboard that installs on a phone like an app. Automatic WhatsApp messages can be switched on through the official WhatsApp Business Platform.',
    faqs: [
      { q: 'Can clients book without making an account?', a: 'Yes. A first name and a mobile number are enough, and nothing is paid online.' },
      { q: 'Does the salon approve each booking?', a: 'Yes. Every request waits until someone at the salon confirms it, suggests another time or declines it.' },
      { q: 'Can the owner change prices without a developer?', a: 'Yes. Prices, services, offers, opening hours and days off are all changed in the dashboard.' },
      { q: 'Can the same system work for another kind of business?', a: 'Yes. Any business that sells time can use this structure: clinics, repair companies, studios, tutors. We change the services, the questions and the messages to fit.' },
    ],
    open: [{ label: 'Open the website', href: '/demos/greater-heights/' }],
    projects: ['greater-heights-hair'],
    related: [
      { label: 'Websites with a complete booking system', to: '/services/websites' },
      { label: 'Booking, reminder and payment systems', to: '/services/automation' },
      { label: 'Family Dental: two websites for one clinic', to: '/work/family-dental' },
      { label: 'Salon websites with online booking', to: '/industries/salons' },
    ],
  },
  'family-dental': {
    title: 'Dental Clinic Website With Online Booking: Family Dental',
    description: 'How we built two websites for a dental clinic in Peshawar: a 3D site that opens up a tooth, and a fast classic site with 15 treatment pages.',
    h1: 'Family Dental: two websites for one dental clinic',
    answer: 'Family Dental & Aesthetic Clinic is a dental clinic on Nasir Bagh Road, Peshawar. We built it two websites: a 3D site that shows patients what happens inside a tooth, and a lighter classic site with a page for each of 15 treatments. On both, a booking assistant takes the appointment request.',
    facts: [
      { label: 'Client', value: 'Dental clinic in Peshawar' },
      { label: 'What we built', value: 'Two websites, each with a booking assistant' },
      { label: 'Where it stands', value: 'Live' },
    ],
    problem: [
      'Most patients do not know what a root canal or an implant involves, and that makes them put the visit off. A list of treatments does not answer the fear.',
      'So the site had to explain treatments in plain pictures and words, and let patients ask for an appointment at any hour without a phone call.',
    ],
    built: [
      { title: 'A tooth that opens as you scroll', text: 'Enamel, dentin, pulp and roots come apart one by one, each with a plain explanation.' },
      { title: 'Treatments shown step by step', text: 'How an implant is placed and how an infected tooth is saved, in four steps each.' },
      { title: 'A whitening slider', text: 'Patients drag between two shades to see what the treatment changes. The page says that results depend on the natural colour.' },
      { title: '15 treatment pages', text: 'The classic site gives each treatment its own page, from check-ups to dentures, so patients land on the one they searched for.' },
      { title: 'A booking assistant', text: 'It asks for the treatment, the day and the patient’s name and number, then hands the request to the clinic on WhatsApp.' },
      { title: 'Everything the first visit needs', text: 'The dentist, the address, patient reviews and what happens at each stage of a first visit.' },
    ],
    stepsTitle: 'How a patient books',
    steps: [
      { title: 'Reads about the treatment', text: 'In 3D or on a simple page, whichever version they opened.' },
      { title: 'Opens the booking assistant', text: 'It picks up the treatment they were reading about, or asks which one they need.' },
      { title: 'Chooses a day and leaves a number', text: 'The whole request takes about a minute.' },
      { title: 'The clinic confirms on WhatsApp', text: 'The final time always comes from the clinic, so nothing is promised that the dentist cannot keep.' },
    ],
    shots: [
      { src: '/work/dental.webp', width: 1100, height: 688, alt: 'A 3D tooth separated into enamel, dentin, pulp and roots', caption: 'The 3D site: a tooth taken apart layer by layer' },
      { src: '/work/dental-assistant.webp', width: 1300, height: 812, alt: 'Booking assistant open beside the Family Dental headline', caption: 'The booking assistant' },
      { src: '/work/dental-classic.webp', width: 1100, height: 688, alt: 'Classic Family Dental home page with booking and call buttons', caption: 'The classic site, lighter for slow connections' },
    ],
    madeWith: 'The 3D site uses Three.js and GSAP. The classic site uses Next.js. The clinic confirms appointments on WhatsApp, so it has no new software to learn.',
    quote: { text: 'They carefully understood all our requirements and built the website exactly according to our needs. They also successfully brought our storytelling vision to life, just the way we wanted.', name: 'Dr. Lubna Khan', role: 'Head of Department, Family Dental Clinic' },
    faqs: [
      { q: 'Why does one clinic have two websites?', a: 'The 3D version explains treatments in a way people remember, but it is heavier to load. The classic version opens faster and gives every treatment its own page. The clinic can use either one.' },
      { q: 'Can patients pick an exact time?', a: 'They ask for a day and a time of day, and the clinic confirms the exact time on WhatsApp. For clinics that want patients to pick from free slots, we build a live calendar like the one on Greater Heights Hair.' },
      { q: 'Does the assistant give medical advice?', a: 'It books visits and answers quick questions about the clinic. Medical questions belong with the dentist.' },
      { q: 'Do I need a 3D website for my clinic?', a: 'Usually not. If patients mainly search for a treatment and call, the classic site does the job. 3D is worth it when you want to explain treatments visually and stand out.' },
    ],
    open: [{ label: 'Open the 3D website', href: '/demos/family-dental/' }, { label: 'Open the classic website', href: '/demos/family-dental-classic/' }],
    projects: ['family-dental-3d', 'family-dental-classic'],
    related: [
      { label: 'Websites with a complete booking system', to: '/services/websites' },
      { label: 'AI assistants that answer and book', to: '/services/ai-assistants' },
      { label: 'Greater Heights Hair: website, booking and dashboard', to: '/work/greater-heights-hair' },
      { label: 'Clinic and dental websites with booking', to: '/industries/clinics' },
    ],
  },
  'district-nerve-center': {
    title: 'District Nerve Center Software for District Offices',
    description: 'Who built the District Nerve Center software for Bajaur and Dir Lower, how a case moves from report to closure, and what a district office gets.',
    h1: 'District Nerve Center: emergency and complaint software for district offices',
    answer: 'AI Soft Tech Solution, led by founder Imtiaz Ahmad, designed and built the District Nerve Center software used by the district control rooms of Bajaur and Dir Lower in Khyber Pakhtunkhwa, Pakistan. It logs every emergency once, sends it to the responsible officer on WhatsApp and escalates it when nobody answers. The district administrations run the centers; we build the software.',
    facts: [
      { label: 'For', value: 'District control rooms in Khyber Pakhtunkhwa' },
      { label: 'Bajaur', value: 'In daily use' },
      { label: 'Dir Lower', value: 'Live since November 2026' },
      { label: 'Bannu', value: 'Government project' },
    ],
    problem: [
      'A fire, a flood or a road accident can reach a district office by phone, by message and by word of mouth. Without one shared record, the same event is written down more than once and it is hard to say who is dealing with it.',
      'The control room needed one record for each case, one officer who has to answer for it, and a clock that does not depend on someone remembering to check.',
    ],
    built: [
      { title: 'One control room screen', text: 'Emergencies started today, officers who responded, cases resolved and the state of every open one.' },
      { title: 'Alerts on WhatsApp', text: 'Officers get the details where they already are. They do not learn a new app.' },
      { title: 'Automatic escalation', text: 'If there is no reply in the set time, the case moves up by itself.' },
      { title: 'Public complaints', text: 'Citizens can report by WhatsApp, and the control room decides what happens with each report.' },
      { title: 'Daily work of the district', text: 'Situation reports, department activities with photos and video, development projects, directives and meetings with due dates.' },
      { title: 'Records and reports', text: 'Response times by officer and department, in English and Urdu, with nightly backups.' },
    ],
    stepsTitle: 'How a case moves',
    steps: [
      { title: 'Reported once', text: 'A citizen, an officer or the control room files it in seconds, even when the internet is down.' },
      { title: 'Sent to one officer', text: 'The control room assigns it and the officer gets the details on WhatsApp.' },
      { title: 'Escalated if silent', text: 'The server runs the clock. No reply in the set time and it moves up.' },
      { title: 'Closed on record', text: 'Every step is kept, from the first report to the last action taken.' },
    ],
    shots: [
      { src: '/work/dnc-home.webp', width: 1700, height: 796, alt: 'District Nerve Center home screen for Dir Lower with open emergencies and officer responses, sample data', caption: 'The control room screen' },
      { src: '/work/dnc-report.webp', width: 1300, height: 812, alt: 'Report form with emergency types such as fire, flood, medical and road accident', caption: 'Reporting an emergency' },
    ],
    shotsNote: 'Screens are from the Dir Lower system and show sample data only.',
    madeWith: 'TypeScript, Node.js and PostgreSQL, with alerts through WhatsApp. Each district runs its own separate system with its own data.',
    faqs: [
      { q: 'Who built the District Nerve Center for Bajaur and Dir Lower?', a: 'The software was designed and built by AI Soft Tech Solution, led by founder Imtiaz Ahmad. The centers themselves are run by the district administrations.' },
      { q: 'Can another district get the same system?', a: 'Yes. Each district gets its own separate installation with its own departments, officers and data. It can start with emergencies and grow into complaints, projects and daily reports, as Dir Lower did.' },
      { q: 'Can we see it before deciding?', a: 'Yes. The live systems are private, so we show a walkthrough with sample data. Ask for one on WhatsApp or through the form below.' },
      { q: 'Do officers have to install an app?', a: 'No. They receive cases on WhatsApp. The control room works in a web browser.' },
      { q: 'Is it only for government?', a: 'The same structure fits any organisation where a case must reach one person and be closed on time: utilities, hospitals, housing societies, large facilities.' },
    ],
    open: [],
    projects: ['dnc-bajaur', 'dnc-dir-lower', 'dnc-bannu'],
    related: [
      { label: 'Government and office systems', to: '/services/government-systems' },
      { label: 'Custom apps and dashboards', to: '/services/custom-apps' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
  },
  sellops: {
    title: 'TikTok Shop Agency Software: Creators, Invoices, Payroll',
    description: 'SellOps keeps a TikTok Shop agency’s creators, revenue, invoices and payouts in one login, with listing drafts for Etsy sellers. See the screens.',
    h1: 'SellOps: one login for TikTok Shop agencies and Etsy sellers',
    answer: 'SellOps is a web app we designed and built for people who sell through TikTok Shop and Etsy. A TikTok Shop agency keeps its creators, revenue, invoices and payouts in one place. An Etsy seller gets product ideas and a complete listing draft written by AI, ready to check and edit.',
    facts: [
      { label: 'For', value: 'TikTok Shop agencies and Etsy sellers' },
      { label: 'What we built', value: 'Web app with accounts, dashboards and AI tools' },
      { label: 'Whose it is', value: 'Our own product, not a client’s' },
      { label: 'Still to come', value: 'Etsy listings manager, Amazon section' },
    ],
    problem: [
      'An agency that works with many creators has to know four things at any moment: who sold what, what commission each one is on, which invoices are open and who is still waiting to be paid. In separate spreadsheets, those four answers stop matching.',
      'SellOps ties all four to the same creator, so revenue, invoices and payouts always point at the same person.',
    ],
    built: [
      { title: 'A list of creators', text: 'Name, username, category, commission rate and whether they are active, with notes and contact details.' },
      { title: 'Revenue by creator', text: 'Every amount is saved with its date and creator, and the dashboard adds up the last 30 days.' },
      { title: 'Invoices that number themselves', text: 'Each invoice gets the next number, a due date and a status: draft, sent or paid. The unpaid total stays at the top.' },
      { title: 'Payouts by period', text: 'What each creator is owed for a pay period, what has been paid and what is pending.' },
      { title: 'Product ideas for Etsy', text: 'Type a keyword and AI suggests niches with keywords, product ideas and its own estimate of demand and competition.' },
      { title: 'Listing drafts for Etsy', text: 'AI writes the title, description, 13 tags and a suggested price, and keeps every draft in a library.' },
    ],
    stepsTitle: 'A month in a TikTok Shop agency',
    steps: [
      { title: 'Add the creators', text: 'Each one with a category and a commission rate.' },
      { title: 'Record what they sell', text: 'Amount, date and creator. The dashboard updates by itself.' },
      { title: 'Create the invoices', text: 'The number is filled in for you. Mark each one as sent, then as paid.' },
      { title: 'Close the pay period', text: 'Enter each payout, mark it as paid, and see who is still waiting.' },
    ],
    shots: [
      { src: '/work/sellops.webp', width: 1500, height: 938, alt: 'SellOps TikTok Shop dashboard with revenue, active creators, open invoices and pending payroll, sample data', caption: 'The agency dashboard' },
      { src: '/work/sellops-invoices.webp', width: 1300, height: 812, alt: 'SellOps invoices with automatic numbers, due dates and draft, sent or paid status, sample data', caption: 'Invoices, with the unpaid total on top' },
      { src: '/work/sellops-payroll.webp', width: 1300, height: 812, alt: 'SellOps payroll for one month with paid and pending payouts, sample data', caption: 'Payouts for one pay period' },
    ],
    shotsNote: 'All names and amounts on these screens are made up.',
    madeWith: 'Next.js and TypeScript, with a PostgreSQL database on Neon. Every account sees only its own records. The Etsy tools use Claude, an AI model by Anthropic.',
    led: 'designed and led this project',
    faqs: [
      { q: 'Does SellOps connect to TikTok Shop by itself?', a: 'No. In this version the team enters revenue in the app. When a client needs sales to arrive automatically, we plan that connection as part of their project, because TikTok has to approve access.' },
      { q: 'Does it send the invoices?', a: 'It numbers them, keeps their status and shows what is unpaid. Sending happens outside the app. We can add email or WhatsApp sending in a version made for you.' },
      { q: 'Where do the Etsy demand scores come from?', a: 'They are estimates by the AI model, not figures from Etsy. Use them to choose what to look into, then check the real search results before you make a product.' },
      { q: 'Can you build the same thing for another kind of agency?', a: 'Yes. Any business that pays people a share of what they bring in has the same needs: sales teams, affiliates, talent agencies, resellers. We change the fields, the rules and the reports.' },
    ],
    open: [],
    projects: ['sellops'],
    related: [
      { label: 'E-commerce and TikTok Shop tools', to: '/services/ecommerce' },
      { label: 'Custom apps and dashboards', to: '/services/custom-apps' },
      { label: 'Software for online stores and shops', to: '/industries/online-stores' },
    ],
  },
  smartedu: {
    title: 'School Management System Prototype: SmartEdu',
    description: 'SmartEdu is our prototype of a school management system: students, attendance, exams, fees and a guardian view. See what works and what comes next.',
    h1: 'SmartEdu: a school management system prototype',
    answer: 'SmartEdu is a prototype we built to show how one system can run a school: student records, attendance, exam results, fees and a view for guardians. A school can click through it and say what to change before we build its own version.',
    facts: [
      { label: 'For', value: 'Schools, academies and colleges' },
      { label: 'What we built', value: 'A prototype to click through' },
      { label: 'Whose it is', value: 'Our own project, not a client’s' },
      { label: 'Where it stands', value: 'Prototype, not in use at a school' },
    ],
    problem: [
      'In many schools the admission register, the attendance sheet, the marks and the fee book are kept in different places by different people. A simple question from a parent then needs three of them.',
      'It is hard to describe the right system on paper. A prototype lets the principal, the teachers and the accountant see the same screens and argue about details early, when changes are cheap.',
    ],
    built: [
      { title: 'Student records', text: 'Admission, class, guardian and status, with a search and a separate step for students who leave.' },
      { title: 'Attendance by class', text: 'Mark a class, see who is present or absent, and download the list as a PDF.' },
      { title: 'Exam results', text: 'Enter marks by hand, or upload a marks sheet and let AI read it. Results download as a PDF.' },
      { title: 'Student lists from a photo', text: 'Upload a paper list and AI turns it into student records, so nobody types them again.' },
      { title: 'Fees and expenses', text: 'Record a fee with its payment method, record what the school spends, and look up a student’s payments.' },
      { title: 'A view for each role', text: 'Head, teacher, accountant, guardian and student each see their own menu.' },
    ],
    stepsTitle: 'From prototype to your school',
    steps: [
      { title: 'You click through it', text: 'With your principal, a teacher and whoever collects the fees.' },
      { title: 'You tell us what is different', text: 'Your classes, fee rules, exam terms, languages and reports.' },
      { title: 'We build your version', text: 'With your own database, real accounts and strict access for each role.' },
      { title: 'You start with one part', text: 'Usually fees or attendance. The rest follows once the staff is used to it.' },
    ],
    shots: [
      { src: '/work/smartedu-exams.webp', width: 1300, height: 812, alt: 'SmartEdu exam results for one class with marks in maths, science and English, sample data', caption: 'Exam results for one class' },
      { src: '/work/smartedu-students.webp', width: 1300, height: 812, alt: 'SmartEdu student directory with filters by class and tabs for admission, promotion and withdrawal, sample data', caption: 'The student directory' },
      { src: '/work/smartedu-guardians.webp', width: 1300, height: 812, alt: 'SmartEdu guardian hub listing students and whether the guardian has signed, sample data', caption: 'What guardians have seen and signed' },
    ],
    shotsNote: 'All names and marks on these screens are made up.',
    madeWith: 'React and TypeScript with a Firebase database. Google’s Gemini reads uploaded lists and marks sheets and writes comments on a student’s results.',
    led: 'designed and led this prototype',
    faqs: [
      { q: 'Can my school start using SmartEdu today?', a: 'Not as it is. It is a prototype. We use it to agree on what your school needs, then build a version with your own database, accounts and access rules.' },
      { q: 'Which parts are still only a design?', a: 'The finance totals and the salary screens show sample figures, and the messages are not sent to anyone. Transport, library and stock are in the menu but not built yet.' },
      { q: 'Can parents see their child’s results and fees?', a: 'That is the plan for a finished version: each guardian signs in and sees only their own child. The prototype shows how those screens could look.' },
      { q: 'Can it work in Urdu or another language?', a: 'Yes, in the version we build for you. We have already built a system with reports in English and Urdu for district offices in Pakistan.' },
    ],
    open: [],
    projects: ['smart-education'],
    related: [
      { label: 'Custom apps and dashboards', to: '/services/custom-apps' },
      { label: 'Booking, reminder and payment systems', to: '/services/automation' },
      { label: 'District Nerve Center: a system in daily use', to: '/work/district-nerve-center' },
      { label: 'Every industry we work in', to: '/industries' },
    ],
  },
};

/** The page that tells a project's full story, if it has one. */
export function caseFor(projectSlug: string): string | undefined {
  const slug = Object.keys(CASE_STUDIES).find((k) => CASE_STUDIES[k].projects.includes(projectSlug));
  return slug && `/work/${slug}`;
}
