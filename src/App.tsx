import { lazy, Suspense, useEffect, useLayoutEffect, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import HomePage from './components/home/HomePage';
import ContactBand from './components/site/ContactBand';
import SiteFooter from './components/site/SiteFooter';
import SiteHeader from './components/site/SiteHeader';
import { startMotion } from './lib/motion';

const AdminRoute = lazy(() => import('./components/AdminRoute'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const ProfitScoutPage = lazy(() => import('./components/ProfitScoutPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const BlogPostPage = lazy(() => import('./components/BlogPostPage'));
const SubmitTestimonial = lazy(() => import('./components/SubmitTestimonial'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));
const BlueprintLibrary = lazy(() => import('./components/BlueprintLibrary'));
const BlueprintDetail = lazy(() => import('./components/BlueprintDetail'));
const TermsAndConditions = lazy(() => import('./components/TermsAndConditions'));
const WebsitePrivacyPolicy = lazy(() => import('./components/WebsitePrivacyPolicy'));
const AgencyVsFreelancer = lazy(() => import('./components/AgencyVsFreelancer'));
const TikFulfillGuidePage = lazy(() => import('./components/TikFulfillGuidePage'));
const GuidesLibraryPage = lazy(() => import('./components/GuidesLibraryPage'));
const SellerCopilotGuidePage = lazy(() => import('./components/SellerCopilotGuidePage'));
const AgentSafetyAuditGuidePage = lazy(() => import('./components/AgentSafetyAuditGuidePage'));
const TikTokShopOutreachSellerGuidePage = lazy(() => import('./components/TikTokShopOutreachSellerGuidePage'));
const PromptPackGuidePage = lazy(() => import('./components/PromptPackGuidePage'));
const SellerRadarPart1GuidePage = lazy(() => import('./components/SellerRadarPart1GuidePage'));
const ClaimbackGuidePage = lazy(() => import('./components/ClaimbackGuidePage'));
const MorningBriefingGuidePage = lazy(() => import('./components/MorningBriefingGuidePage'));
const AgentHardeningGuidePage = lazy(() => import('./components/AgentHardeningGuidePage'));
const FeeStackCalculatorGuidePage = lazy(() => import('./components/FeeStackCalculatorGuidePage'));
const CompetitorPriceWatchGuidePage = lazy(() => import('./components/CompetitorPriceWatchGuidePage'));
const AccountHealthGuidePage = lazy(() => import('./components/AccountHealthGuidePage'));
const ShowOnceGuidePage = lazy(() => import('./components/ShowOnceGuidePage'));
const AmazonReturnRuleGuidePage = lazy(() => import('./components/AmazonReturnRuleGuidePage'));
const EcommerceAiToolsGuidePage = lazy(() => import('./components/EcommerceAiToolsGuidePage'));
const AstraApprovalGateGuidePage = lazy(() => import('./components/AstraApprovalGateGuidePage'));
const SevenRoomsGuidePage = lazy(() => import('./components/SevenRoomsGuidePage'));
const SourcePage = lazy(() => import('./components/SourcePage'));
const DemosPage = lazy(() => import('./components/DemosPage'));
const WorkPage = lazy(() => import('./components/WorkPage'));
const NotFound = lazy(() => import('./components/NotFound'));
const ServicePage = lazy(() => import('./components/ServicePage'));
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
          <Route path="/guides/build-your-own-ai-seller-copilot" element={page(<SellerCopilotGuidePage />)} />
          <Route path="/guides/ai-agent-safety-audit" element={page(<AgentSafetyAuditGuidePage />)} />
          <Route path="/guides/tiktok-shop-outreach-seller-guide" element={page(<TikTokShopOutreachSellerGuidePage />)} />
          <Route path="/guides/client-website-prompt-pack" element={page(<PromptPackGuidePage />)} />
          <Route path="/guides/sellerradar-part-1" element={page(<SellerRadarPart1GuidePage />)} />
          <Route path="/guides/claimback" element={page(<ClaimbackGuidePage />)} />
          <Route path="/guides/morning-briefing-agent" element={page(<MorningBriefingGuidePage />)} />
          <Route path="/guides/agent-hardening-guide" element={page(<AgentHardeningGuidePage />)} />
          <Route path="/guides/fee-stack-calculator" element={page(<FeeStackCalculatorGuidePage />)} />
          <Route path="/guides/competitor-price-watch" element={page(<CompetitorPriceWatchGuidePage />)} />
          <Route path="/guides/account-health" element={page(<AccountHealthGuidePage />)} />
          <Route path="/guides/show-once-automation-repetitive-tasks" element={page(<ShowOnceGuidePage />)} />
          <Route path="/guides/amazon-return-rule" element={page(<AmazonReturnRuleGuidePage />)} />
          <Route path="/guides/ecommerce-ai-tools" element={page(<EcommerceAiToolsGuidePage />)} />
          <Route path="/guides/gpt-63-astra-approval-gate" element={page(<AstraApprovalGateGuidePage />)} />
          <Route path="/guides/sevenrooms-auto-renewal-trap" element={page(<SevenRoomsGuidePage />)} />
          <Route path="/source" element={page(<SourcePage />)} />
          <Route path="/blog" element={page(<BlogPage />)} />
          <Route path="/blog/:slug" element={page(<BlogPostPage />)} />
          <Route path="/submit-testimonial" element={page(<SubmitTestimonial />)} />
          <Route path="/blueprint-library" element={page(<BlueprintLibrary />)} />
          <Route path="/blueprint-library/:id" element={page(<BlueprintDetail />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Routes>
      </SiteFrame>
    </BrowserRouter>
  );
}
