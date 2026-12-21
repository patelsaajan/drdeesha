export interface CareItem {
  /** Short title, set as the row's lead */
  title: string
  /** One line under it: what it is, in the patient's terms */
  detail: string
}

// The two cards under the hero. Treatments are the ones the rest of the site
// already names (the About copy, the case studies) plus emergency care, which
// PRODUCT.md calls out as one of the three reasons patients arrive. Keep both
// lists to what Dr Deesha actually offers at Smart Smiles.
export const services: CareItem[] = [
  {
    title: 'Check-ups and hygiene',
    detail: 'Thorough examinations, cleans and advice that keep small problems small.',
  },
  {
    title: 'Fillings and repairs',
    detail: 'Tooth-coloured fillings and restorations that blend in with your smile.',
  },
  {
    title: 'Teeth whitening',
    detail: 'Professional, dentist-led whitening for a brighter, natural-looking result.',
  },
  {
    title: 'Composite bonding',
    detail: 'Reshape chips, gaps and worn edges in a single, conservative visit.',
  },
  {
    title: 'Clear aligners',
    detail: 'Discreet straightening, planned around the smile you want.',
  },
  {
    title: 'Emergency appointments',
    detail: 'Prompt help when you are in pain, with a clear plan from there.',
  },
]

export const audiences: CareItem[] = [
  {
    title: 'NHS patients',
    detail: 'Everyday dental care with the same time and attention as any other visit.',
  },
  {
    title: 'Private patients',
    detail: 'Longer appointments and the full range of cosmetic options.',
  },
  {
    title: 'Children and families',
    detail: 'Gentle first visits that help little ones build good habits early.',
  },
  {
    title: 'Older patients',
    detail: 'Patient, practical care for changing teeth, gums and dentures.',
  },
  {
    title: 'Nervous patients',
    detail: 'A calm pace, plain explanations and nothing until you are ready.',
  },
  {
    title: 'Smile makeovers',
    detail: 'For anyone who wants to feel more confident when they smile.',
  },
]
