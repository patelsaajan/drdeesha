// Site-wide SEO metadata — single source of truth for the head tags the
// landing page emits (title, description, canonical, social cards).

// Production origin (no trailing slash) — canonical/social URLs resolve
// against this.
export const siteUrl = 'https://drdeeshadental.com'

export const site = {
  name: 'Dr Deesha Dental',
  /** Full title for search results and social cards */
  title: 'Dr Deesha Dental — Dentist in Ystrad Mynach, South Wales',
  /** Meta description, for search results and social cards. Opens on the
   *  search term and stays under ~155 characters so Google shows it whole. */
  description:
    'NHS and private dentist in Ystrad Mynach, South Wales. Calm, unhurried general and cosmetic dentistry with Dr Deesha at Smart Smiles. Book online.',
  /** Description used in the structured data. Separate from the one above
   *  because Saajan asked (2026-12-22) to keep NHS availability out of the
   *  schema for now; the meta description does mention the NHS. */
  schemaDescription:
    'General and cosmetic dentistry by Dr Deesha at Smart Smiles in Ystrad Mynach, South Wales. Calm, unhurried care, from check-ups and fillings to whitening, bonding and alignment.',
  /** The slogan, as set in the hero and again as the Meet pull-quote. Held
   *  here too so the structured data and llms.txt quote the same words. */
  tagline: 'Helping you feel great about your smile',
  /** Social-card image: the portrait from the Meet section */
  ogImage: `${siteUrl}/images/career/smart-smiles-ystrad-mynach.webp`,
}

// Shown in the footer (registration line and the one live social link) and
// in the Meet section's qualification lockup. Kept beside the SEO metadata
// because the structured data and llms.txt are the other two places that
// state them. Instagram and TikTok are left out until the footer has real
// links for them.
export const dentist = {
  name: 'Dr Deesha',
  /** Her full name as patients give it in the reviews on the page */
  fullName: 'Dr Deesha Chudasama',
  gdcNumber: '309307',
  postNominals: ['BChD', 'MChD', 'BSc', 'PgDip'],
  portrait: `${siteUrl}/images/about/dr-deesha-portrait.webp`,
  linkedIn: 'https://www.linkedin.com/in/deesha-chudasama-b7544428b/',
}
