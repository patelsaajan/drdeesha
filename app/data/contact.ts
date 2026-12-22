export interface DayHours {
  day: string
  /** 24hr "HH:MM", or null if closed that day */
  open: string | null
  close: string | null
}

// Monday and Friday hours are as Saajan gave them on 2026-12-22 ("I believe");
// Tuesday to Thursday are still the original, unconfirmed entries. Check all
// five with the practice.
export const practice = {
  name: 'Smart Smiles',
  location: 'Ystrad Mynach',
  bookingHref: 'https://smartsmiles.portal.dental/',
  // 19 Bedwlwyn Rd, Ystrad Mynach, Hengoed CF82 7AA — via Nominatim/OSM.
  address: {
    street: '19 Bedwlwyn Road',
    locality: 'Ystrad Mynach, Hengoed',
    postcode: 'CF82 7AA',
    country: 'GB',
  },
  coordinates: { lat: 51.6419655, lng: -3.2360676 },
  hours: [
    { day: 'Monday', open: '08:30', close: '19:00' },
    { day: 'Tuesday', open: '09:00', close: '17:30' },
    { day: 'Wednesday', open: '09:00', close: '17:30' },
    { day: 'Thursday', open: '09:00', close: '17:30' },
    { day: 'Friday', open: '08:30', close: '14:30' },
    { day: 'Saturday', open: null, close: null },
    { day: 'Sunday', open: null, close: null },
  ] satisfies DayHours[],
  // The hours above are the practice's. Dr Deesha's own days are narrower,
  // so the booking card and llms.txt say so next to them.
  dentistDaysNote: 'Dr Deesha doesn\'t usually work Fridays.',
}
