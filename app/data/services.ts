import type { AboutParagraph } from './about'

export interface CareItem {
  /** Short title, set as the row's lead */
  title: string
  /** One line under it: what it is, in the patient's terms */
  detail: string
}

// The two cards under the hero. "What I offer" is prose, "Who it's for" is a
// list. Treatments are the ones the rest of the site already names (the
// About copy, the case studies) plus emergency care, which PRODUCT.md calls
// out as one of the three reasons patients arrive. Keep both to what Dr
// Deesha actually offers at Smart Smiles. Marked phrases pick up the same
// amber underline the About section uses.
export const offer: AboutParagraph[] = [
  [
    'Most visits start with everyday dentistry: ',
    { text: 'thorough dental check-ups and hygiene', emphasis: true },
    ', and ',
    { text: 'tooth-coloured fillings', emphasis: true },
    ' that repair the damage without anyone being able to tell. Small problems caught early stay small, and you\'ll always know what I\'ve found and why it matters.',
  ],
  [
    'When you\'re ready for more, there\'s ',
    { text: 'professional whitening', emphasis: true },
    ', ',
    { text: 'composite bonding', emphasis: true },
    ' to reshape chips, gaps and worn edges, and ',
    { text: 'clear aligners', emphasis: true },
    ' for discreet straightening, each planned around the smile you actually want.',
  ],
  [
    'And if you\'re in pain, ',
    { text: 'emergency appointments', emphasis: true },
    ' get you seen promptly, with a clear plan from there.',
  ],
]

export const audiences: CareItem[] = [
  {
    title: 'NHS patients',
    detail: 'NHS dental care with the same time and attention as any other visit.',
  },
  {
    title: 'Private patients',
    detail: 'Private dentistry with longer appointments and the full range of cosmetic options.',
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
