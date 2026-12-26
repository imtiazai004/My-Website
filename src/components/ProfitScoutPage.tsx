import { BUSINESS, FOUNDER } from '../config/business';
import { usePageSeo } from '../lib/seo';
import Faqs, { faqJsonLd } from './site/Faqs';
import PageHero from './site/PageHero';
import Words from './site/Words';

const STORE_URL = 'https://chromewebstore.google.com';
const SELLING_PLATFORMS = ['Amazon', 'eBay', 'TikTok Shop', 'Walmart', 'Etsy'];
const SOURCING_PLATFORMS = ['AliExpress', 'Alibaba', '1688.com', 'DHgate', 'Global Sources', 'Made-in-China'];

const FEATURE_CATEGORIES = [
  {
    label: 'Core Product Analysis',
    title: 'Everything about a product — in seconds',
    subtitle: 'Click one button on any product page and get a complete breakdown. No setup, no API key, no account needed.',
    features: [
      { title: 'Product Score (0–100)', desc: 'Composite score based on price sweet spot, demand signals, competition level, and profit margin potential. Higher = better opportunity.' },
      { title: 'GO / CAUTION / NO-GO Verdict', desc: 'A clear decision checking 6 criteria: price range, review count, demand proof, brand lock, margin viability, and category trend.' },
      { title: 'Auto-Inject Quick Bar', desc: 'A live score bar appears automatically at the bottom of every product page — no clicks needed. Score, BSR, price, revenue, and margin instantly visible.' },
      { title: 'Listing Quality Score (A–F)', desc: 'Grades how well a competitor optimized their listing. A low-grade competitor is your opening — beat them with a better title, bullets, and images.' },
      { title: 'BuyBox Detection', desc: 'Detects if one seller dominates the Buy Now button. If locked, the score drops 25 points — a critical red flag before you commit to inventory.' },
      { title: 'Review Velocity', desc: 'Estimated new reviews per month. High velocity means the product is growing fast — a signal to move quickly or reconsider the competition level.' },
      { title: 'Seller Count', desc: 'How many sellers compete on this listing. Multiple sellers prove demand. One seller means BuyBox risk. Critical intel before entering any niche.' },
      { title: 'FBA Detection', desc: 'Detects whether the top seller uses Amazon FBA. FBA sellers get the Prime badge and BuyBox preference — know the barrier before you invest.' },
      { title: 'Variation Finder', desc: 'All color/size/pack variants shown as clickable ASIN chips. Find the under-competitive variant that other sellers haven\'t spotted yet.' },
      { title: 'Risk Analysis (4 Dimensions)', desc: 'Every product rated across Demand Risk, Supply Risk, Regulatory Risk, and Margin Risk — each Low / Medium / High. Know exactly what you\'re walking into.' },
    ],
  },
  {
    label: 'X-Ray Niche Scanner',
    title: 'See every competitor\'s revenue — like Helium 10, but free',
    subtitle: 'One click on any search results page opens a full competitor revenue table. Research entire niches in minutes, not hours.',
    features: [
      { title: 'Full Competitor Revenue Table', desc: 'Shows price, reviews, real Last Month Sales, est. monthly revenue, est. units/mo, est. profit/mo, BSR, brand, and seller for every product on screen.' },
      { title: 'Niche Analysis Panel', desc: 'Average price, average reviews, price range, and competition difficulty rating — Easy / Medium / Hard / Very Hard — for the entire niche in one panel.' },
      { title: 'Ads Filter (Sponsored Hidden)', desc: 'Sponsored products auto-hidden by default. You always start with clean organic research. Toggle to show/hide ads with a single click.' },
      { title: 'Real "Last Month Sales" Data', desc: 'Amazon shows "X+ bought in past month" on popular listings. ProfitScout scrapes this real number directly — not estimated, straight from Amazon.' },
      { title: 'X-Ray CSV Export', desc: 'Export the full competitor niche table to a spreadsheet in one click — price, revenue, BSR, brand, seller, and opportunity score for everyone.' },
      { title: 'Alibaba X-Ray Mode', desc: 'X-Ray and Niche Analysis both work on Alibaba search results pages — see supplier order volumes, prices, and sourcing opportunities side by side.' },
      { title: 'Column Tooltips', desc: 'Hover any column header in the X-Ray table to see what the data means, where it came from, and how it\'s calculated. No guessing, ever.' },
    ],
  },
  {
    label: 'Profit & Sourcing Tools',
    title: 'Know your numbers before you spend a single dollar',
    subtitle: 'Platform fees, supplier tiers, MOQ math — all calculated automatically for the product you\'re looking at right now.',
    features: [
      { title: 'ROI Calculator', desc: 'Enter landed cost % and get: platform fees (Amazon 15%+FBA, eBay 12.9%, TikTok 8%...), net profit per unit, ROI %, and margin % — in real time.' },
      { title: 'Cross-Platform Profit', desc: 'The same product on all 5 selling platforms, side by side. See which marketplace gives you the highest margin before you list anywhere.' },
      { title: 'Sourcing Price Tiers', desc: '3 supplier tiers with estimated prices and direct links: 🛍️ AliExpress (test batch) · 🏭 Alibaba (bulk) · 🏢 1688 Factory Direct (cheapest).' },
      { title: 'MOQ Break-Even Calculator', desc: 'Enter supplier MOQ + cost per unit. Get: total investment, units needed to break even, profit after full MOQ sell-through, and ROI %. Know before you commit.' },
      { title: '1688.com Support', desc: 'RMB prices auto-converted to USD. Factory-direct pricing from 1688 is typically 30–50% cheaper per unit than Alibaba — and ProfitScout supports it natively.' },
    ],
  },
  {
    label: 'Market Intelligence',
    title: 'Understand where the market is heading — not just where it is today',
    subtitle: 'Trend stages, seasonal timing, and product gaps that most sellers never even think to check before listing.',
    features: [
      { title: 'Price & BSR Tracker', desc: 'Every product you scout is auto-tracked daily — price, BSR, reviews, and rating. Up to 2,000 products × 365 daily snapshots = 1 full year of market data.' },
      { title: 'TikTok Virality Score', desc: 'Predicts viral potential on TikTok Shop: visual appeal, impulse-buy factor, problem-solving clarity, and niche popularity. Score 70+ = strong viral potential.' },
      { title: 'First-Mover Trend Detector', desc: '5 market stages: 🚀 Trending · 🌱 Emerging · 📈 Established · ⚠️ Saturated · 📉 Declining. Know when to enter before everyone else realizes the opportunity.' },
      { title: 'Seasonal Order Calendar', desc: 'Best months to order inventory and peak sales windows for that product category — including China lead times so you never miss a peak selling season.' },
      { title: 'Market Gap Analysis', desc: 'Identifies unmet customer needs: "No waterproof version exists", "All lack a carrying case", "Competitor images are terrible." Actionable chips you can copy and act on.' },
      { title: 'Review Miner', desc: 'Scrapes and analyzes customer reviews to surface real product complaints. "Strap breaks after 2 weeks" = a flaw you can fix in your version and win.' },
      { title: 'Keepa & CamelCamelCamel Links', desc: 'One-click access to free price history tools for any product. Check price stability, seasonal spikes, and BSR consistency before you commit to sourcing.' },
    ],
  },
  {
    label: 'Lead Management',
    title: 'Build, organize, and compare your product shortlist',
    subtitle: 'A full CRM-style product research workspace — inside your browser, completely offline, no cloud account needed.',
    features: [
      { title: 'Lead Manager (100 Products)', desc: 'Save any product with 25+ fields: score, margin, keywords, trend stage, market gaps, risk rating, and personal notes. Instantly accessible across all sessions.' },
      { title: 'Full Dashboard', desc: 'Opens as a full browser tab. Stats bar (total leads, avg score, best lead), search, platform filter, score filter, demand filter, and sort options — all in one.' },
      { title: 'Side-by-Side Compare Mode', desc: 'Select up to 3 leads and compare them in a detailed winner/loser table. Stop guessing which product to launch next — let the data decide.' },
      { title: 'CSV Export (19 Columns)', desc: 'Export all saved leads to a spreadsheet with 19 columns: score, price, BSR, estimated margin, demand level, keywords, sourcing tiers, and more.' },
      { title: 'Inline Notes (Auto-Save)', desc: 'Add private research notes to any saved lead directly in the dashboard. Notes save automatically as you type — no button, no friction, no lost work.' },
      { title: 'Smart Filter & Sort', desc: 'Filter by platform, score range (High/Medium/Low), and demand level. Sort by newest, highest score, best margin, or easiest to source. Find winners instantly.' },
    ],
  },
  {
    label: 'Gemini AI Mode',
    title: 'Your AI research partner — powered by your own free Google key',
    subtitle: 'Completely optional. Get a free Gemini API key at Google AI Studio and unlock deep AI analysis on every product and niche.',
    features: [
      { title: 'AI Quick-Take (Instant)', desc: 'The moment a product analysis panel opens, AI fires: VERDICT + BEST OPPORTUNITY + TOP RISK + FIRST MOVE. Your executive briefing in under 5 seconds.' },
      { title: 'Full AI Product Chat', desc: 'Ask anything: "Who is the ideal buyer?", "What keywords should I target?", "Is this good for a beginner?" — fully context-aware, conversational AI chat.' },
      { title: 'AI Review Miner', desc: 'AI digs through review patterns and deep category knowledge to surface the most exploitable customer complaints your competitors haven\'t addressed yet.' },
      { title: 'Niche AI Deep Dive', desc: 'On search results pages, tap AI Niche Analysis for a full market report: demand trend, competitive barriers, sourcing recommendations, and entry strategy.' },
      { title: 'AI Listing Writer', desc: 'Generate a complete Amazon listing draft — keyword-rich title, 5 optimized bullet points, and a product description built to rank and convert.' },
    ],
  },
];

const EXTRA_FEATURES = [
  { title: 'Quick Search', desc: 'Analyze any product by name — no product page needed. Spot something on TikTok or YouTube? Type the name and get instant full analysis.' },
  { title: '100% Private & Secure', desc: 'Everything stays in your browser. No account, no sign-up, no data sold. Your Gemini key never leaves your device — not even to us.' },
  { title: 'Customizable Score Weights', desc: 'Adjust 5 scoring sliders (Price · Competition · Demand · Margin · Trend) to fit your strategy. Dropshippers and private label sellers score differently.' },
  { title: 'Built-in Help Chatbot', desc: 'Ask any question about ProfitScout and get an instant, specific answer from the built-in knowledge base. Your personal guide, right inside the extension.' },
];

const FAQS = [
  { q: 'Is ProfitScout really free?', a: 'Yes — 100% free, forever. No subscription, no trial, no credit card. AI features require your own free Google Gemini API key.' },
  { q: 'Does it work on all Amazon marketplaces?', a: 'Yes. ProfitScout supports Amazon US, UK, CA, DE, FR, IT, ES, JP, and AU.' },
  { q: 'Do I need an API key to use it?', a: 'No. All 44 core features work with zero setup. The optional Gemini AI mode requires a free key from Google AI Studio.' },
  { q: 'Is my data safe?', a: 'All your leads, settings, and tracking data stay in your browser\'s local storage. Only anonymous product metadata (price, BSR) is synced for market intelligence.' },
  { q: 'Can I use it for sourcing research?', a: 'Yes — ProfitScout supports 6 sourcing platforms including Alibaba, AliExpress, 1688, and DHgate, with full sourcing score and price tier comparisons.' },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'ProfitScout',
      applicationCategory: 'BrowserApplication',
      operatingSystem: 'Chrome',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@id': `${BUSINESS.websiteUrl}/#organization` },
    },
    faqJsonLd(FAQS),
  ],
};

export default function ProfitScoutPage() {
  usePageSeo({
    title: `ProfitScout: Free Product Research Extension | ${BUSINESS.brandName}`,
    description: 'Free Chrome extension for product research on Amazon, eBay, TikTok Shop, Walmart and Etsy: X-Ray niche scanner, ROI calculator and price tracker. No sign-up.',
    canonical: `${BUSINESS.websiteUrl}/profitscout`,
    jsonLd: JSON_LD,
  });

  return (
    <main id="main" className="hp">
      <PageHero
        title="ProfitScout scores any product in one click"
        lead="A free Chrome extension for product research. Score any Amazon, eBay, TikTok Shop, Walmart or Etsy listing, see competitor revenue, and track price history for a year. No account needed."
      >
        <div className="facts-row"><span>Built by {FOUNDER.name}</span><span>44 features</span><span>12 platforms</span></div>
        <div className="row">
          <a className="btn" href={STORE_URL} target="_blank" rel="noopener noreferrer">Add to Chrome</a>
          <a className="btn alt" href="#features">See the features</a>
        </div>
      </PageHero>

      <section className="band" aria-labelledby="video-h">
        <div className="in">
          <div className="head"><h2 id="video-h"><Words>See it in action</Words></h2><p>How ProfitScout turns a product page into a full research report.</p></div>
          <div className="video">
            <iframe src="https://www.youtube-nocookie.com/embed/D6g1DsVMXFQ?rel=0" title="ProfitScout tutorial" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          </div>
        </div>
      </section>

      <section className="band lite" aria-labelledby="platforms-h">
        <div className="in split">
          <h2 id="platforms-h"><Words>Works where you sell and source</Words></h2>
          <div>
            <h3>Selling</h3><p>{SELLING_PLATFORMS.join(', ')}</p>
            <h3 style={{ marginTop: 24 }}>Sourcing</h3><p>{SOURCING_PLATFORMS.join(', ')}</p>
          </div>
        </div>
      </section>

      <div id="features">
        {[...FEATURE_CATEGORIES, { label: 'Even more', title: 'And there is more', subtitle: 'Small tools that save time every day.', features: EXTRA_FEATURES }].map((c) => (
          <section key={c.label} className="band" style={{ paddingBottom: 0 }}>
            <div className="in">
              <div className="head"><h2><Words>{c.title}</Words></h2><p>{c.subtitle}</p></div>
              <div className="cards">{c.features.map((f) => <div key={f.title} className="feat" data-up><h3>{f.title}</h3><p>{f.desc}</p></div>)}</div>
            </div>
          </section>
        ))}
      </div>

      <section className="band" aria-labelledby="ps-faq">
        <div className="in faq">
          <div className="s"><h2 id="ps-faq"><Words>Common questions</Words></h2><p>Read the <a className="lnk" href="/profitscout-privacy" style={{ padding: 0 }}>privacy policy</a>.</p></div>
          <Faqs items={FAQS} />
        </div>
      </section>
    </main>
  );
}
