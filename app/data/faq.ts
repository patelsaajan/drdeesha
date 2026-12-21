import type { CareItem } from './services'

// The Treatments + FAQ section, just above the booking panel. Treatments are
// the ones the site already shows elsewhere (Services copy, case studies), so
// nothing here promises a treatment Dr Deesha doesn't offer. FAQ answers stick
// to what the site states and to how NHS dentistry works in Wales; anything
// practice-specific (current NHS availability, private prices) points to
// reception rather than quoting a figure. Review with Dr Deesha.
export const treatments: CareItem[] = [
  { title: 'Dental check-ups', detail: 'A thorough examination of your teeth, gums and mouth, with clear advice.' },
  { title: 'Hygiene and cleans', detail: 'Professional cleaning to keep gums healthy and stains at bay.' },
  { title: 'Tooth-coloured fillings', detail: 'Natural-looking repairs for decay and damage.' },
  { title: 'Crowns and bridges', detail: 'Rebuilding broken teeth and replacing missing ones, including resin-retained bridges.' },
  { title: 'Teeth whitening', detail: 'Dentist-led whitening for a brighter, natural result.' },
  { title: 'Composite bonding', detail: 'Reshaping chips, gaps and worn edges, usually in one visit.' },
  { title: 'Composite veneers', detail: 'Refreshing the shape and shade of front teeth without heavy drilling.' },
  { title: 'Clear aligners', detail: 'Discreet teeth straightening, planned around your smile.' },
  { title: 'Emergency dental care', detail: 'Prompt help with toothache, swelling and broken teeth.' },
]

export interface FaqItem {
  q: string
  a: string
}

export const faqs: FaqItem[] = [
  {
    q: 'Do you see NHS and private patients?',
    a: 'Yes. Dr Deesha treats both NHS and private patients at Smart Smiles in Ystrad Mynach. NHS availability changes over time, so contact reception to check whether NHS places are open right now.',
  },
  {
    q: 'How much does treatment cost?',
    a: 'NHS dentistry in Wales is charged in set bands, depending on the treatment you need. Private fees depend on the treatment, and you\'ll always get a written plan with the costs before anything starts.',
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
