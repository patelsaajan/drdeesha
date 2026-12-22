import type { CareItem } from './services'

// The Treatments + FAQ section, which closes the page body. Treatments are
// the ones the site already shows elsewhere (Services copy, case studies), so
// nothing here promises a treatment Dr Deesha doesn't offer. Hygiene is
// deliberately absent: that is the hygienist's work, not hers (Saajan,
// 2026-12-22). They are sorted
// into three groups by why a patient comes in, and each description is held
// to a few words: nine equal items with two-line descriptions were hard to
// scan. FAQ answers stick to what the site states and to how NHS dentistry
// works in Wales; anything practice-specific (current NHS availability,
// private prices) points to reception rather than quoting a figure. Review
// with Dr Deesha.
export interface TreatmentGroup {
  name: string
  items: CareItem[]
}

export const treatmentGroups: TreatmentGroup[] = [
  {
    name: 'Everyday care',
    items: [
      { title: 'Dental check-ups', detail: 'A full look at teeth, gums and mouth.' },
      { title: 'Tooth-coloured fillings', detail: 'Natural-looking repairs.' },
    ],
  },
  {
    name: 'Cosmetic dentistry',
    items: [
      { title: 'Teeth whitening', detail: 'Brighter, natural results.' },
      { title: 'Composite bonding', detail: 'Fixes chips, gaps and worn edges.' },
      { title: 'Composite veneers', detail: 'New shape and shade, minimal drilling.' },
      { title: 'Clear aligners', detail: 'Discreet straightening.' },
    ],
  },
  {
    name: 'Repair and urgent',
    items: [
      { title: 'Crowns and bridges', detail: 'Rebuild or replace damaged teeth.' },
      { title: 'Emergency dental care', detail: 'Fast help with pain or breakages.' },
    ],
  },
]

export interface FaqItem {
  q: string
  a: string
  /** Shown on the page but kept out of the structured data and llms.txt.
   *  Set on the NHS availability and fees answers, which Saajan asked to
   *  hold back from both (2026-12-22) until they are confirmed with the
   *  practice. Remove the flag to publish the answer there too. */
  pageOnly?: true
}

export const faqs: FaqItem[] = [
  {
    q: 'Do you see NHS and private patients?',
    a: 'Yes. Dr Deesha treats both NHS and private patients at Smart Smiles in Ystrad Mynach. NHS availability changes over time, so contact reception to check whether NHS places are open right now.',
    pageOnly: true,
  },
  {
    q: 'How much does treatment cost?',
    a: 'NHS dentistry in Wales is charged in set bands, depending on the treatment you need. Private fees depend on the treatment, and you\'ll always get a written plan with the costs before anything starts.',
    pageOnly: true,
  },
  {
    q: 'I\'m nervous about the dentist. Can you help?',
    a: 'Absolutely. Many of Dr Deesha\'s patients are nervous. Your first visit can be just a look and a conversation, everything is explained before it happens, and nothing goes ahead until you\'re ready.',
  },
  {
    q: 'Do you see children?',
    a: 'Yes. Children and families are welcome, and early, gentle visits help little ones build good habits and feel at home at the dentist.',
  },
  {
    q: 'What happens at my first appointment?',
    a: 'A full dental check-up: your teeth, gums and mouth, plus X-rays if they\'re needed. You\'ll get a clear explanation of what was found and a plan for any treatment, with no pressure to decide on the day.',
  },
  {
    q: 'I need an emergency dentist in Ystrad Mynach. What should I do?',
    a: 'Contact Smart Smiles as early in the day as you can and the team will do their best to see you promptly. Outside opening hours, call NHS 111 Wales for urgent dental advice.',
  },
  {
    q: 'Can I get a second opinion?',
    a: 'Of course. Bring any X-rays, treatment plans or photos from another practice, and you\'ll get an honest view of what\'s realistic, what it involves and what it costs.',
  },
]

/** The FAQs that may be repeated outside the page: FAQPage JSON-LD and
 *  llms.txt read this list, the visible accordion reads `faqs`. */
export const publishedFaqs = faqs.filter(f => !f.pageOnly)
