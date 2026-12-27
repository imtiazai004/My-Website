import { BUSINESS, FOUNDER } from '../config/business';
import { usePageSeo } from '../lib/seo';
import { LegalPageLayout, LegalSection } from './LegalPageLayout';

/** Privacy policy of the ProfitScout Chrome extension. The website's own policy is WebsitePrivacyPolicy. */
export default function PrivacyPolicy() {
  usePageSeo({
    title: 'ProfitScout Privacy Policy | AI Soft Tech Solution',
    description: 'Privacy policy for the ProfitScout Chrome extension. Your data stays in your browser. No personal data collected, no data sold, no account required.',
    canonical: `${BUSINESS.websiteUrl}/profitscout-privacy`,
  });

  return (
    <LegalPageLayout
      title="ProfitScout privacy policy"
      description={`ProfitScout is a free Chrome extension for e-commerce product research offered under the ${BUSINESS.brandName} brand. For the purposes of this Privacy Policy, ${BUSINESS.brandName} is operated by ${BUSINESS.legalCompanyName}, which is responsible for handling personal information in accordance with this policy. It explains what data the extension handles and how it is used.`}
      lastUpdated="June 14, 2026"
    >
      <LegalSection title="1. Data we collect">
        <p>ProfitScout does not collect any personal information. The extension reads publicly visible product data (title, price, reviews, BSR, images) from supported e-commerce websites solely to perform local analysis.</p>
      </LegalSection>
      <LegalSection title="2. Data storage">
        <p>All data is stored locally in your browser using Chrome's built-in storage API. None of this data is transmitted to any external server controlled by the developer.</p>
        <ul>
          <li>Your settings (cost %, FBA fee, auto-inject preference)</li>
          <li>Your saved leads (up to 100 products)</li>
          <li>Your product tracking history (up to 2,000 products)</li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Gemini API key">
        <p>If you choose to enable AI features, you provide your own Google Gemini API key. This key is stored only in your browser's local storage and is sent directly to Google's Generative Language API (generativelanguage.googleapis.com). It is never sent to the developer or any third party.</p>
      </LegalSection>
      <LegalSection title="4. Firebase sync">
        <p>ProfitScout sends anonymous product metadata (price, BSR, sourcing score) to a Firebase Realtime Database owned by the developer. This is used to build aggregated market intelligence. No personal information, browsing history, or API keys are included in this sync.</p>
      </LegalSection>
      <LegalSection title="5. Third-party services">
        <ul>
          <li>Google Generative Language API (only when Gemini key is provided by user)</li>
          <li>Google Firebase Realtime Database (anonymous product metadata only)</li>
          <li>Amazon Autocomplete API (for keyword suggestions)</li>
        </ul>
      </LegalSection>
      <LegalSection title="6. Data sharing">
        <p>We do not sell, trade, or share any user data with third parties.</p>
      </LegalSection>
      <LegalSection title="7. Contact" highlighted>
        <p>{FOUNDER.name}, {BUSINESS.brandName}, operated by {BUSINESS.legalCompanyName}</p>
        <p>Email: <a href="mailto:imtiazahmad@aisofttechsolution.com">imtiazahmad@aisofttechsolution.com</a></p>
        <p>WhatsApp: <a href={BUSINESS.whatsapp.pk.href}>{BUSINESS.whatsapp.pk.display}</a></p>
      </LegalSection>
    </LegalPageLayout>
  );
}
