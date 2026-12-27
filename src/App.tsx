import { lazy, Suspense, useEffect, useLayoutEffect, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import HomePage from './components/home/HomePage';
import ContactBand from './components/site/ContactBand';
import SiteFooter from './components/site/SiteFooter';
import SiteHeader from './components/site/SiteHeader';
import { startMotion } from './lib/motion';
import { countWhatsAppClicks } from './lib/whatsapp';

const AdminRoute = lazy(() => import('./components/AdminRoute'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const ProfitScoutPage = lazy(() => import('./components/ProfitScoutPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const BlogPostPage = lazy(() => import('./components/BlogPostPage'));
const SubmitTestimonial = lazy(() => import('./components/SubmitTestimonial'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));
const TermsAndConditions = lazy(() => import('./components/TermsAndConditions'));
const WebsitePrivacyPolicy = lazy(() => import('./components/WebsitePrivacyPolicy'));
const AgencyVsFreelancer = lazy(() => import('./components/AgencyVsFreelancer'));
const TikFulfillGuidePage = lazy(() => import('./components/TikFulfillGuidePage'));
const GuidesLibraryPage = lazy(() => import('./components/GuidesLibraryPage'));
const TikTokShopOutreachSellerGuidePage = lazy(() => import('./components/TikTokShopOutreachSellerGuidePage'));
const SellerRadarPart1GuidePage = lazy(() => import('./components/SellerRadarPart1GuidePage'));
const ClaimbackGuidePage = lazy(() => import('./components/ClaimbackGuidePage'));
const MorningBriefingGuidePage = lazy(() => import('./components/MorningBriefingGuidePage'));
const FeeStackCalculatorGuidePage = lazy(() => import('./components/FeeStackCalculatorGuidePage'));
const CompetitorPriceWatchGuidePage = lazy(() => import('./components/CompetitorPriceWatchGuidePage'));
const AccountHealthGuidePage = lazy(() => import('./components/AccountHealthGuidePage'));
const AmazonReturnRuleGuidePage = lazy(() => import('./components/AmazonReturnRuleGuidePage'));
const DemosPage = lazy(() => import('./components/DemosPage'));
const WorkPage = lazy(() => import('./components/WorkPage'));
const NotFound = lazy(() => import('./components/NotFound'));
const ServicePage = lazy(() => import('./components/ServicePage'));
const IndustriesPage = lazy(() => import('./components/IndustriesPage'));
const CasePage = lazy(() => import('./components/CasePage'));
const IndustryPage = lazy(() => import('./components/IndustryPage'));
const FaqPage = lazy(() => import('./components/FaqPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));

export const ADMIN_PATH = '/sts-x9k2m7p4-console';

/** Pages that are not selling anything, so they end without the contact section. */
const NO_CONTACT = new Set(['/privacy', '/terms', '/profitscout-privacy', '/submit-testimonial']);

/** New page: start at the top. Link with a #section: wait until that section exists, then go to it. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return;
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el || ++tries > 30) {
        clearInterval(timer);
        el?.scrollIntoView();
      }
    }, 100);
    return () => clearInterval(timer);
  }, [hash, key]);

  return null;
}

/** Header, footer, contact section and motion shared by every public page. */
function SiteFrame({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const isAdmin = pathname === ADMIN_PATH;

  useEffect(() => (isAdmin ? undefined : startMotion()), [isAdmin]);
  useEffect(() => (isAdmin ? undefined : countWhatsAppClicks()), [isAdmin]);

  if (isAdmin) return children;
  return (
    <>
      <SiteHeader />
      {children}
      {!NO_CONTACT.has(pathname) && <ContactBand />}
      <SiteFooter />
      <Suspense fallback={null}><ChatWidget /></Suspense>
    </>
  );
}

const page = (el: ReactNode) => <Suspense fallback={<div className="page-wait" />}>{el}</Suspense>;

export default function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <ScrollManager />
      <SiteFrame>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path={ADMIN_PATH} element={page(<AdminRoute />)} />
          <Route path="/work" element={page(<WorkPage />)} />
          <Route path="/services/:id" element={page(<ServicePage />)} />
          <Route path="/work/:slug" element={page(<CasePage />)} />
          <Route path="/industries" element={page(<IndustriesPage />)} />
          <Route path="/industries/:id" element={page(<IndustryPage />)} />
          <Route path="/about" element={page(<AboutPage />)} />
          <Route path="/faq" element={page(<FaqPage />)} />
          <Route path="/demos" element={page(<DemosPage />)} />
          <Route path="/profitscout" element={page(<ProfitScoutPage />)} />
          <Route path="/profitscout-privacy" element={page(<PrivacyPolicy />)} />
          <Route path="/privacy" element={page(<WebsitePrivacyPolicy />)} />
          <Route path="/terms" element={page(<TermsAndConditions />)} />
          <Route path="/compare/agency-vs-freelancer" element={page(<AgencyVsFreelancer />)} />
          <Route path="/guides" element={page(<GuidesLibraryPage />)} />
          <Route path="/guides/tikfulfill-build-guide" element={page(<TikFulfillGuidePage />)} />
          <Route path="/guides/tiktok-shop-outreach-seller-guide" element={page(<TikTokShopOutreachSellerGuidePage />)} />
          <Route path="/guides/sellerradar-part-1" element={page(<SellerRadarPart1GuidePage />)} />
          <Route path="/guides/claimback" element={page(<ClaimbackGuidePage />)} />
          <Route path="/guides/morning-briefing-agent" element={page(<MorningBriefingGuidePage />)} />
          <Route path="/guides/fee-stack-calculator" element={page(<FeeStackCalculatorGuidePage />)} />
          <Route path="/guides/competitor-price-watch" element={page(<CompetitorPriceWatchGuidePage />)} />
          <Route path="/guides/account-health" element={page(<AccountHealthGuidePage />)} />
          <Route path="/guides/amazon-return-rule" element={page(<AmazonReturnRuleGuidePage />)} />
          <Route path="/blog" element={page(<BlogPage />)} />
          <Route path="/blog/:slug" element={page(<BlogPostPage />)} />
          <Route path="/submit-testimonial" element={page(<SubmitTestimonial />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Routes>
      </SiteFrame>
    </BrowserRouter>
  );
}
