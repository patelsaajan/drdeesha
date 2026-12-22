import { aboutTopics } from './about'
import { careerSteps } from './career'
import { featuredCases } from './cases'
import { practice } from './contact'
import { treatmentGroups } from './faq'
import { dentist, site, siteUrl } from './site'
import { testimonials } from './testimonials'

// Structured data for the landing page, as one JSON-LD graph: the page, Dr
// Deesha, the practice she works at, the two written-up cases and the
// patient reviews. Every value is read from the data files that also feed
// the visible page, so the markup cannot say anything the page does not.
// That is the rule for this file: no phone number, price, rating or claim
// goes in here unless it is on the page first.
//
// The FAQ has its own FAQPage block, emitted by TreatmentsFaq.vue next to
// the questions it describes.

const ids = {
  site: `${siteUrl}/#website`,
  page: `${siteUrl}/#webpage`,
  person: `${siteUrl}/#dr-deesha`,
  practice: `${siteUrl}/#smart-smiles`,
}

const step = (id: string) => careerSteps.find(s => s.id === id)!
const leeds = step('leeds')
const diploma = step('totally-aesthetic')
const current = step('smart-smiles')

const treatments = treatmentGroups.flatMap(g => g.items)

const practiceNode = {
  '@type': 'Dentist',
  '@id': ids.practice,
  'name': practice.name,
  'url': practice.bookingHref,
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': practice.address.street,
    'addressLocality': practice.address.locality,
    'postalCode': practice.address.postcode,
    'addressCountry': practice.address.country,
  },
  'geo': {
    '@type': 'GeoCoordinates',
    'latitude': practice.coordinates.lat,
    'longitude': practice.coordinates.lng,
  },
  'areaServed': { '@type': 'Place', 'name': practice.location },
  'openingHoursSpecification': practice.hours
    .filter(h => h.open !== null && h.close !== null)
    .map(h => ({
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': h.day,
      'opens': h.open,
      'closes': h.close,
    })),
  'employee': { '@id': ids.person },
  // The Treatments section, group for group.
  'hasOfferCatalog': {
    '@type': 'OfferCatalog',
    'name': `Dental treatments at ${practice.name}, ${practice.location}`,
    'itemListElement': treatmentGroups.map(g => ({
      '@type': 'OfferCatalog',
      'name': g.name,
      'itemListElement': g.items.map(t => ({
        '@type': 'Offer',
        'itemOffered': { '@type': 'Service', 'name': t.title, 'description': t.detail },
      })),
    })),
  },
  'potentialAction': {
    '@type': 'ReserveAction',
    'name': 'Book an appointment',
    'target': practice.bookingHref,
  },
}

const personNode = {
  '@type': 'Person',
  '@id': ids.person,
  'name': dentist.name,
  'alternateName': dentist.fullName,
  'honorificPrefix': 'Dr',
  'honorificSuffix': dentist.postNominals.join(', '),
  'jobTitle': current.qualification,
  // The "Where I practise" entry from the About section
  'description': aboutTopics.find(t => t.id === 'practice')!.body[0],
  'url': `${siteUrl}/`,
  'image': dentist.portrait,
  'sameAs': [dentist.linkedIn],
  'identifier': {
    '@type': 'PropertyValue',
    'propertyID': 'GDC registration number',
    'value': dentist.gdcNumber,
  },
  'worksFor': { '@id': ids.practice },
  'workLocation': { '@id': ids.practice },
  'hasOccupation': {
    '@type': 'Occupation',
    'name': 'Dentist',
    'occupationLocation': { '@type': 'City', 'name': practice.location },
  },
  // The Experience timeline: where she trained, then where she has worked.
  'alumniOf': [
    { '@type': 'CollegeOrUniversity', 'name': leeds.institution },
    ...['newark', 'birmingham'].map(step).map(s => ({
      '@type': 'Organization',
      'name': s.institution,
      'address': { '@type': 'PostalAddress', 'addressLocality': s.location },
    })),
  ],
  'hasCredential': [
    {
      '@type': 'EducationalOccupationalCredential',
      'name': leeds.qualification,
      'credentialCategory': 'degree',
      'recognizedBy': { '@type': 'CollegeOrUniversity', 'name': leeds.institution },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      'name': `${diploma.mark} ${diploma.qualification}`,
      'credentialCategory': 'Postgraduate diploma',
      'recognizedBy': { '@type': 'Organization', 'name': diploma.institution },
    },
  ],
  'knowsAbout': treatments.map(t => t.title),
}

export const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': ids.site,
      'url': `${siteUrl}/`,
      'name': site.name,
      'description': site.schemaDescription,
      'inLanguage': 'en-GB',
      'publisher': { '@id': ids.person },
    },
    {
      '@type': 'WebPage',
      '@id': ids.page,
      'url': `${siteUrl}/`,
      'name': site.title,
      'headline': site.tagline,
      'description': site.schemaDescription,
      'inLanguage': 'en-GB',
      'isPartOf': { '@id': ids.site },
      'about': { '@id': ids.person },
      'mainEntity': { '@id': ids.person },
      'primaryImageOfPage': site.ogImage,
      // The Case studies section
      'hasPart': featuredCases.map(c => ({
        '@type': 'CreativeWork',
        'name': c.study.title,
        'about': c.study.treatment,
        'abstract': c.summary,
        'description': c.study.description,
        'image': [c.study.before, c.study.after].map(src => `${siteUrl}${src}`),
        'author': { '@id': ids.person },
      })),
    },
    personNode,
    practiceNode,
    // The Reviews section, word for word. No star ratings: the page shows
    // none, so none are claimed here.
    ...testimonials.map(t => ({
      '@type': 'Review',
      'itemReviewed': { '@id': ids.person },
      'author': { '@type': 'Person', 'name': t.name },
      'reviewBody': t.quote,
    })),
  ],
}
