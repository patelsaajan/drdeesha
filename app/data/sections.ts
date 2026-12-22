export interface SiteSection {
  /** Matches the section element's `id` attribute on the page */
  id: string
  label: string
  /** Which menus list this entry; 'both' when left out. 'phone' is Home,
   *  which the wordmark beside the desktop nav already covers. 'none' is for
   *  sections kept out of the menus to hold the list short (Saajan,
   *  2026-12-22): they still name themselves in the desktop nav's resting
   *  chip while they are on screen, so the chip never claims you are
   *  somewhere you are not. */
  menu?: 'phone' | 'none'
}

// Single source of truth for the page's section order: the nav's labels and
// jump targets and the footer's quick links both derive from it.
export const siteSections: SiteSection[] = [
  { id: 'home', label: 'Home', menu: 'phone' },
  { id: 'services', label: 'Services', menu: 'none' },
  // The Selected work gallery. "Work" rather than "Cases", which read as the
  // same thing as the written-up Case studies further down.
  { id: 'cases', label: 'Work' },
  { id: 'testimonials', label: 'Reviews' },
  // One entry for her whole story: the Meet panel (where it jumps to), the
  // Experience timeline and the About section, which run back to back.
  { id: 'meet', label: 'About' },
  { id: 'case-studies', label: 'Case studies' },
  { id: 'treatments', label: 'Treatments', menu: 'none' },
  { id: 'faq', label: 'FAQs', menu: 'none' },
  // Not listed: Book Now sits in the nav itself and does the same job.
  { id: 'contact', label: 'Contact', menu: 'none' },
]

export interface SectionAnchor {
  /** Matches a block's `id` attribute on the page */
  id: string
  /** The `siteSections` entry this block reports as while it's the current one */
  navId: string
}

// What the scrollspy actually watches: every block on the page, in document
// order. Most report as their own entry above. Meet, Experience and About all
// report as About, and the Process film, when it is on the page, as Work,
// which it leads into.
//
// Order is load-bearing — the pick is "last block in page order crossing the
// pivot", which is what keeps a pinned block (the Reviews deck) from winning every
// comparison.
export const sectionAnchors: SectionAnchor[] = [
  { id: 'home', navId: 'home' },
  { id: 'services', navId: 'services' },
  { id: 'process', navId: 'cases' },
  { id: 'cases', navId: 'cases' },
  { id: 'testimonials', navId: 'testimonials' },
  { id: 'meet', navId: 'meet' },
  { id: 'experience', navId: 'meet' },
  { id: 'about', navId: 'meet' },
  { id: 'case-studies', navId: 'case-studies' },
  { id: 'treatments', navId: 'treatments' },
  // Sits inside the treatments section, so it must come after it
  { id: 'faq', navId: 'faq' },
  { id: 'contact', navId: 'contact' },
]
