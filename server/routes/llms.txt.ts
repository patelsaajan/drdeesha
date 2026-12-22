import { aboutTopics } from '../../app/data/about'
import type { AboutParagraph } from '../../app/data/about'
import { careerSteps } from '../../app/data/career'
import { featuredCases } from '../../app/data/cases'
import { practice } from '../../app/data/contact'
import { publishedFaqs, treatmentGroups } from '../../app/data/faq'
import { audiences, offer } from '../../app/data/services'
import { dentist, site, siteUrl } from '../../app/data/site'
import { testimonials } from '../../app/data/testimonials'

// /llms.txt: a plain-text summary of the site for AI assistants and
// answer engines, in the llms.txt layout (title, one-line summary, then
// sections). It is generated from the data files behind the page instead of
// being kept as a hand-written file, so it cannot drift from the page or say
// something the page does not: change the copy in app/data and this follows.
// The route is prerendered (see routeRules in nuxt.config.ts), so it ships
// as a static file.
//
// Left out on purpose: the seven gallery cases not written up in the Case
// studies section. cases.ts notes that some of that copy is still
// placeholder, and this file should only carry what is known to be real.

/** Paragraphs in the About and Services data can carry emphasis runs; this
 *  flattens one to its plain words. */
const plain = (p: AboutParagraph) =>
  (typeof p === 'string' ? p : p.map(run => (typeof run === 'string' ? run : run.text)).join(''))
    .replace(/\s+/g, ' ')
    .trim()

const hours = practice.hours
  .map(h => `- ${h.day}: ${h.open && h.close ? `${h.open} to ${h.close}` : 'closed'}`)
  .join('\n')

const address = [practice.address.street, practice.address.locality, practice.address.postcode].join(', ')

const body = `# ${site.name}

> ${dentist.name} is a dentist at ${practice.name} in ${practice.location}, South Wales, providing NHS and private dental care: general and cosmetic dentistry in a calm, unhurried setting. "${site.tagline}."

This is ${dentist.name}'s own website. Everything below is taken from the page at ${siteUrl}/ and nothing has been added to it. Appointments are booked through ${practice.name}, the practice she works at.

## Key facts

- Name: ${dentist.name} (${dentist.fullName}), ${dentist.postNominals.join(', ')}
- Role: ${careerSteps.find(s => s.current)!.qualification} at ${practice.name}, ${practice.location}
- GDC registration number: ${dentist.gdcNumber}
- Practice: ${practice.name}, ${address}
- Patients: NHS and private, adults and children
- Book an appointment: ${practice.bookingHref}
- LinkedIn: ${dentist.linkedIn}

## Opening hours at ${practice.name}

${hours}

${practice.dentistDaysNote}

## About ${dentist.name}

${aboutTopics.map(t => `### ${t.heading}\n\n${t.body.map(plain).join('\n\n')}`).join('\n\n')}

## What she offers

${offer.map(plain).join('\n\n')}

## Dental treatments

${treatmentGroups.map(g => `### ${g.name}\n\n${g.items.map(t => `- ${t.title}: ${t.detail}`).join('\n')}`).join('\n\n')}

## Who it's for

${audiences.map(a => `- ${a.title}: ${a.detail}`).join('\n')}

## Training and experience

${careerSteps.map(s => `- ${s.year}: ${s.qualification}, ${s.institution} (${s.location}). ${s.description}`).join('\n')}

## Case studies

${featuredCases.map(c => `### ${c.study.title} (${c.study.treatment})

${c.study.description.trim()}

${c.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

${c.study.meta.map(m => `${m.label}: ${m.value}`).join(' · ')}`).join('\n\n')}

## Patient reviews

Quoted word for word, as they appear on the page.

${testimonials.map(t => `- "${t.quote}" (${t.name})`).join('\n')}

## Frequently asked questions

${publishedFaqs.map(f => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Links

- [${site.name}](${siteUrl}/): the full page, with before and after photographs
- [Book an appointment at ${practice.name}](${practice.bookingHref}): online booking
`

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return body
})
