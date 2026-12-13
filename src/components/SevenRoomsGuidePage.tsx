import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, BookOpen, FileText, CalendarCheck, ArrowUpRight } from 'lucide-react';
import Navbar from './Navbar';
import ShaderBackground from './ui/shader-background';
import { usePageSeo } from '../lib/seo';
import { BUSINESS, FOUNDER } from '../config/business';

const PDF_URL = '/guides/sevenrooms-auto-renewal-trap.pdf';
const GUIDE_URL = `${BUSINESS.websiteUrl}/guides/sevenrooms-auto-renewal-trap`;

export default function SevenRoomsGuidePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  usePageSeo({
    title: '90 Days\' Notice. Renewed for 24 Months Anyway. (Free Guide)',
    description:
      'Briars Inn gave 90 days\' notice to cancel SevenRooms — and got auto-renewed for 24 months anyway. The £370-a-month fee, the customer data the restaurant cannot reach, the tables that unassign into double bookings, and the £4,440-a-year bill. The own booking system that keeps the diary and the customer list with the restaurant, plus the checklist to read before signing any booking platform.',
    canonical: GUIDE_URL,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: '90 Days\' Notice. Renewed for 24 Months Anyway.',
      description:
        'Briars Inn gave 90 days\' notice to cancel SevenRooms — and got auto-renewed for 24 months anyway. The £370-a-month fee, the customer data the restaurant cannot reach, the tables that unassign into double bookings, and the £4,440-a-year bill.',
      author: { '@type': 'Person', name: FOUNDER.name, url: FOUNDER.url },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.brandName,
        url: BUSINESS.websiteUrl,
      },
      mainEntityOfPage: GUIDE_URL,
      datePublished: '2026-12-11',
      inLanguage: 'en',
    },
  });

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white scroll-smooth relative overflow-x-hidden">
      <ShaderBackground />
      <div className="grain-bg" />
      <div className="grid-texture" />
      <div className="soft-vignette" />

      <Navbar />

      <main className="relative z-20 px-6 pb-24 pt-36">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/guides"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-500 transition-colors hover:text-brand-accent"
          >
            &larr; All guides
          </Link>

          <header className="mb-10 max-w-3xl">
            <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-brand-accent/20 bg-brand-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-accent">
              <CalendarCheck size={12} /> Free guide
            </div>
            <h1
              className="mb-3 text-4xl font-bold md:text-5xl"
              style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
            >
              90 Days&rsquo; Notice. Renewed for 24 Months Anyway.
            </h1>
            <p className="text-lg text-slate-600">
              A restaurant gave 90 days&rsquo; notice to cancel. SevenRooms
              renewed it for 24 months anyway. Briars Inn, 23 Nov 2026, on
              Trustpilot (1.6/5 from 90 reviews): &ldquo;We gave 90 days
              notice only to be told we automatically renewed for 24 months.
              It&rsquo;s extortion.&rdquo; The &pound;370-a-month fee, the
              customer data the restaurant cannot reach, and the tables that
              unassign into double bookings.
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <FileText size={13} /> PDF · 4 pages · English
            </div>
          </header>

          <div className="mb-10 flex flex-wrap gap-3">
            <a
              href={PDF_URL}
              download="SevenRooms-Auto-Renewal-Trap-Guide.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-accent px-6 py-3 font-semibold text-white transition-colors hover:opacity-90"
            >
              <Download size={18} /> Download PDF
            </a>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition-colors hover:border-slate-400"
            >
              <BookOpen size={18} /> Open in new tab
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <iframe
              src={PDF_URL}
              title="90 Days' Notice. Renewed for 24 Months Anyway. (PDF)"
              className="h-[70vh] min-h-[480px] w-full bg-white"
            />
          </div>

          <article className="mx-auto mt-14 max-w-3xl">
            <h2
              className="mb-6 text-2xl font-bold"
              style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
            >
              The full breakdown
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-slate-700">
              <p>
                A restaurant gave 90 days&rsquo; notice to cancel.
                SevenRooms renewed it for 24 months anyway.
              </p>
              <p>
                Briars Inn, 23 Nov 2026, on Trustpilot (1.6/5 from 90
                reviews): &ldquo;We gave 90 days notice only to be told we
                automatically renewed for 24 months. It&rsquo;s
                extortion.&rdquo;
              </p>
              <p>
                Same review: &pound;370 a month, no access to their own
                customer data, tables unassigning so double bookings happen,
                and support that replies days later from another continent.
                Other restaurants are already looking for the exit — one
                thread last month just asks for &ldquo;SevenRooms
                competitors with good guest management but fewer expensive
                extras.&rdquo;
              </p>
              <p>
                The maths for one year: &pound;4,440 in fees, plus a
                renewal nobody agreed to in plain language, plus Saturday
                tables lost to double bookings.
              </p>
              <p>
                The fix isn&rsquo;t a cheaper platform. It&rsquo;s owning
                the booking book: bookings straight into your own diary,
                your customer list stays yours, no auto-renewal trap, and
                WhatsApp confirmation chasing no-shows automatically.
              </p>
              <h3
                className="pt-2 text-xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
              >
                1. The gap: the review quotes, verbatim
              </h3>
              <p>
                SevenRooms sits at <strong>1.6 out of 5 on Trustpilot, from
                90 reviews</strong>. The pattern in those reviews is the
                same complaint told ninety different ways: the contract, the
                data, the bookings and the support.
              </p>
              <blockquote className="border-l-4 border-brand-accent bg-slate-50 px-4 py-3 italic text-slate-600">
                &ldquo;We gave 90 days notice only to be told we
                automatically renewed for 24 months. It&rsquo;s extortion
                &amp; really bad business practice.&rdquo; &mdash; Briars
                Inn, Burradoo, Australia, 23 Nov 2026
              </blockquote>
              <p>The same review lists the rest of the bill:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>&pound;370 a month</strong> — the fee that keeps
                  coming whether the system helps or not.
                </li>
                <li>
                  <strong>&ldquo;You don&rsquo;t have access to&rdquo; your
                  own customer data</strong> — the restaurant&rsquo;s
                  regulars, locked inside someone else&rsquo;s system.
                </li>
                <li>
                  <strong>&ldquo;Tables unassign with their ridiculous
                  auto-assign software so double bookings often
                  occur&rdquo;</strong> — two parties, one table, on a
                  Saturday night.
                </li>
                <li>
                  <strong>Support is a chat system, and &ldquo;someone in
                  the US replies days later&rdquo;</strong> — while the
                  double-booked table is standing at the door tonight.
                </li>
              </ul>
              <p>
                Other reviews add more of the same: an <strong>&pound;80
                cancellation fee charged inside the permitted window</strong>,
                booking forms that don&rsquo;t load, and reservations that
                don&rsquo;t exist when the guest arrives at the venue. And
                on 6 Nov 2026, a thread on r/CRMSoftware was restaurants
                actively asking for SevenRooms competitors &ldquo;with good
                guest management but fewer expensive extras&rdquo; — they
                are already looking for the exit. The complaints repeat
                across 90 reviews, from restaurants already paying
                &pound;245–&pound;370 a month. This is not one angry
                customer. It is the product working as sold.
              </p>
              <h3
                className="pt-2 text-xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
              >
                2. The real cost of one year
              </h3>
              <p>
                The monthly fee is the smallest part of the bill. Add it up:
              </p>
              <table className="w-full border-collapse text-[15px]">
                <thead>
                  <tr className="bg-[#0a1128] text-white">
                    <th className="border border-slate-300 px-3 py-2 text-left"></th>
                    <th className="border border-slate-300 px-3 py-2 text-left">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2">Monthly fee (&pound;370 &times; 12)</td>
                    <td className="border border-slate-300 px-3 py-2">&pound;4,440 a year</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2">Auto-renewal (24 months, no plain-language agreement)</td>
                    <td className="border border-slate-300 px-3 py-2">&pound;8,880 locked in</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2">Double-booked Saturday tables</td>
                    <td className="border border-slate-300 px-3 py-2">lost covers, lost regulars, bad reviews</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2">Customer data the restaurant cannot reach</td>
                    <td className="border border-slate-300 px-3 py-2">every repeat booking costs full price to win back</td>
                  </tr>
                </tbody>
              </table>
              <p>
                <strong>&pound;4,440 a year</strong> buys a booking system
                the restaurant does not control, data it cannot export, and
                a renewal clause it never agreed to in plain language. The
                renewal is the expensive part: 90 days&rsquo; notice given,
                and the contract still rolled on for two more years —
                &pound;8,880 committed before the restaurant could walk
                away. A Saturday table lost to a double booking costs more
                than the cover price: it costs the regular who booked it,
                and the review they leave afterwards.
              </p>
              <h3
                className="pt-2 text-xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
              >
                3. The own booking system
              </h3>
              <p>
                The fix isn&rsquo;t a cheaper platform. It&rsquo;s owning
                the booking book. The system has four pieces, each one
                closing a gap the reviews above exposed:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Bookings straight into the restaurant&rsquo;s own
                  diary</strong> — the customer books on the
                  restaurant&rsquo;s own website. No auto-assign software
                  moving tables around, no reservation that doesn&rsquo;t
                  exist when the guest arrives.
                </li>
                <li>
                  <strong>The customer list stays the restaurant&rsquo;s
                  property</strong> — every booking adds a name and number
                  to the restaurant&rsquo;s own list. The next booking from
                  the same regular costs nothing extra to win back.
                </li>
                <li>
                  <strong>No auto-renewal trap</strong> — the restaurant
                  owns the system. There is no contract that renews itself
                  for 24 months, no cancellation fee inside a permitted
                  window, no exit that needs 90 days&rsquo; notice.
                </li>
                <li>
                  <strong>WhatsApp confirmation chasing no-shows
                  automatically</strong> — the booking is confirmed on
                  WhatsApp, a reminder goes out before the table time, and
                  a quiet customer gets chased automatically. Empty tables
                  are the other way a restaurant&rsquo;s night disappears
                  — the system fights both.
                </li>
              </ul>
              <p>
                Building it follows the same steps as any custom app: write
                the prompt as the spec, build the booking page and diary
                with a vibe-coding platform (v0, Lovable, Bolt or Replit),
                connect WhatsApp Business so confirmations and reminders
                arrive where the restaurant already talks to customers,
                test with real scenarios (double booking, no-show, late
                cancellation, a table that needs moving), deploy on Vercel
                or Netlify, then run it beside the old system for one month
                and compare.
              </p>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[15px]">
                Build a restaurant booking page for [restaurant name]. Show
                the tables and time slots, let the customer pick a date,
                time and party size, and send the booking to WhatsApp at
                [number]. The customer list belongs to the restaurant —
                every booking saves the name and phone number. No
                auto-renewal, no per-booking fee. Keep the design clean,
                the text large, and make the booking button visible on
                every screen. No login required.
              </div>
              <h3
                className="pt-2 text-xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
              >
                4. Checklist: before you sign any booking platform
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Renewal clause</strong> — does the contract
                  auto-renew? For how long? How much notice, in writing,
                  ends it — and what happens if you miss the window by a day?
                </li>
                <li>
                  <strong>Data export</strong> — can you download your full
                  customer list, with names and numbers, at any time, in a
                  usable file? If not, your regulars are not yours.
                </li>
                <li>
                  <strong>Per-cover fees</strong> — is there a fee per
                  booking or per cover on top of the monthly price? What
                  does a busy Saturday actually cost?
                </li>
                <li>
                  <strong>Support hours</strong> — when the system
                  double-books a table on Saturday night, who answers, how
                  fast, and in your timezone?
                </li>
                <li>
                  <strong>Cancellation fees</strong> — is there a fee for
                  cancelling inside the permitted window? What counts as
                  &ldquo;permitted&rdquo;?
                </li>
                <li>
                  <strong>Table control</strong> — can you assign and lock
                  tables yourself, or does auto-assign move them without
                  asking?
                </li>
                <li>
                  <strong>Exit cost</strong> — what does leaving cost in
                  money and in lost data, on day one and on day ninety?
                </li>
              </ul>
              <p>
                Every &ldquo;I don&rsquo;t know&rdquo; on that list is a
                clause waiting to surprise you. Ask for the answers in
                writing before you sign — a platform that won&rsquo;t put
                them in writing has already answered.
              </p>
              <h3
                className="pt-2 text-xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif', color: '#1a7fe6' }}
              >
                5. The question to ask before you sign
              </h3>
              <p>
                Would you sign a contract where the renewal terms arrive
                after you&rsquo;ve signed? Briars Inn gave 90 days&rsquo;
                notice and still got 24 more months. The &pound;4,440 a
                year was the visible part. The renewal, the locked-in
                customer data and the double-booked Saturdays were the rest
                of the bill.
              </p>
              <p>
                The restaurants already looking for the exit have the right
                instinct. The way out is not another platform with a
                friendlier sales call — it is a booking book the restaurant
                owns, a customer list it can download, and a confirmation
                on WhatsApp that chases the no-show before the table sits
                empty.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PDF_URL}
                download="SevenRooms-Auto-Renewal-Trap-Guide.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-accent px-6 py-3 font-semibold text-white transition-colors hover:opacity-90"
              >
                <Download size={18} /> Download the Guide
              </a>
              <a
                href="https://aisofttechsolution.com/guides"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition-colors hover:border-slate-400"
              >
                All free guides <ArrowUpRight size={16} />
              </a>
            </div>
          </article>

          <p className="mt-8 text-center text-sm text-slate-500">
            Written by {BUSINESS.brandName} — we build websites, tools and
            applications that help businesses grow.
          </p>
        </div>
      </main>
    </div>
  );
}
