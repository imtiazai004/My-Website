export const BUSINESS = {
  /** The name visitors see: logo, headings and text. */
  brandName: 'Soft Tech Solution',
  /** The full name search engines and AI assistants should know: page titles and structured data (owner's decision, December 2026). */
  searchName: 'AI Soft Tech Solution',
  legalCompanyName: 'Atlantic LTD STORE LIMITED',
  statementDescriptor: 'AI SOFT TECH SOLUTION',
  companyNumber: '15025294',
  registeredOffice: '#243 4 Blenheim Court, Peppercorn Close, Peterborough, PE1 2DU, United Kingdom',
  /** ISO country of registration (England and Wales). */
  registeredCountry: 'GB',
  supportEmail: 'info@aisofttechsolution.com',
  websiteUrl: 'https://aisofttechsolution.com',
  logoUrl: 'https://aisofttechsolution.com/logo.png',
  whatsapp: {
    uk: { display: '+44 7462 086661', href: 'https://wa.me/447462086661', tel: '+44-7462-086661' },
    pk: { display: '+92 300 5863032', href: 'https://wa.me/923005863032', tel: '+92-300-5863032' },
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/imtiazahmad004',
    facebook: 'https://www.facebook.com/imtiaz.ahmad.3133',
    linkedinCompany: 'https://www.linkedin.com/company/ai-soft-tech-solution',
  },
} as const;

/** The founder — used for author bylines and Person structured data. */
export const FOUNDER = {
  name: 'Imtiaz Ahmad',
  jobTitle: 'Founder & CEO',
  photo: '/imtiaz-ahmad.webp',
  /** Spoken by the founder on the homepage. */
  line: 'You talk to me, not to an account manager.',
  url: BUSINESS.social.linkedin,
  /** The only public profiles shown, as the owner asked. */
  profiles: [
    { label: 'LinkedIn', href: BUSINESS.social.linkedin },
    { label: 'Facebook', href: BUSINESS.social.facebook },
  ],
  sameAs: [BUSINESS.social.linkedin, BUSINESS.social.facebook],
} as const;

export const FOOTER_DISCLOSURE = `${BUSINESS.brandName}, also known as ${BUSINESS.searchName}, is operated by ${BUSINESS.legalCompanyName}, a company registered in England and Wales${
  BUSINESS.companyNumber ? ` under company number ${BUSINESS.companyNumber}` : ''
}.`;

export const PAYMENT_DISCLOSURE = `Payments for ${BUSINESS.brandName} are processed by ${BUSINESS.legalCompanyName}.`;

export const STATEMENT_DESCRIPTOR_DISCLOSURE = `Your bank or card statement may show ${BUSINESS.statementDescriptor}.`;

/** schema.org Person node for the founder (reuse inside @graph arrays). */
export const FOUNDER_JSONLD = {
  '@type': 'Person',
  '@id': `${BUSINESS.websiteUrl}/#founder`,
  name: FOUNDER.name,
  jobTitle: FOUNDER.jobTitle,
  image: `${BUSINESS.websiteUrl}${FOUNDER.photo}`,
  url: `${BUSINESS.websiteUrl}/about`,
  sameAs: [...FOUNDER.sameAs],
  worksFor: { '@id': `${BUSINESS.websiteUrl}/#organization` },
};

/** schema.org Organization node (also embedded statically in index.html). */
export const ORGANIZATION_JSONLD = {
  '@type': 'Organization',
  '@id': `${BUSINESS.websiteUrl}/#organization`,
  name: BUSINESS.searchName,
  alternateName: BUSINESS.brandName,
  legalName: BUSINESS.legalCompanyName,
  url: BUSINESS.websiteUrl,
  logo: BUSINESS.logoUrl,
  email: BUSINESS.supportEmail,
  founder: { '@id': `${BUSINESS.websiteUrl}/#founder` },
  address: { '@type': 'PostalAddress', addressCountry: BUSINESS.registeredCountry },
  sameAs: [BUSINESS.social.linkedinCompany, BUSINESS.social.linkedin],
};
