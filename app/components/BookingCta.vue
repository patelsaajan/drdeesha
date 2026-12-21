<template>
  <!-- The page's booking prompt, shared by the Services section and the end of
       About so the two can't drift apart. A full-width panel: title and a line
       of reassurance with the button, stacking below lg. The `detailed`
       variant (end of About, right above the contact footer) splits 60/40: how
       booking works on the left, address and opening hours stacked on the right. The
       button keeps the site's CTA convention: solid primary resolving to
       accent on hover. -->
  <aside
    class="w-full rounded-2xl border border-primary/10 bg-white p-7 shadow-card sm:p-9 lg:p-10"
    aria-label="Book an appointment"
  >
    <div
      class="flex flex-col gap-6"
      :class="detailed ? 'lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12' : 'lg:flex-row lg:items-center lg:justify-between lg:gap-12'"
    >
      <div class="max-w-2xl">
        <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary">
          {{ detailed ? 'Book a dental appointment' : `${practice.name} · ${practice.location}` }}
        </p>
        <h3 class="m-0 mt-4 font-serif text-[clamp(1.5rem,2.4vw,2.125rem)] font-normal leading-snug tracking-heading text-foreground">
          {{ detailed ? `Booking a dentist in ${practice.location} is the easy part.` : 'Ready when you are.' }}
        </h3>
        <template v-if="detailed">
          <p class="m-0 mt-3 font-sans text-base font-normal leading-relaxed text-foreground/80">
            Appointments are booked through {{ practice.name }}' online portal,
            where you can pick a time that suits you. If you'd rather talk it
            through first, call or pop into reception and the team will find
            you a slot.
          </p>
          <p class="m-0 mt-3 font-sans text-base font-normal leading-relaxed text-foreground/80">
            New patients are always welcome. Mention you'd like to see me and
            you'll be booked in with me directly.
          </p>
        </template>
        <p v-else class="m-0 mt-3 font-sans text-base font-normal leading-relaxed text-foreground/80">
          Whether it's a check-up you've been putting off or the smile you've been
          thinking about for years, book a visit and we'll take it from there, at
          your pace.
        </p>

        <a
          v-if="detailed"
          :href="practice.bookingHref"
          :class="BUTTON"
          class="mt-8"
        >
          Book an appointment
        </a>
      </div>

      <!-- Right 40%: Where over When as stacked rows, one ruled column beside
           the 60% content column. -->
      <div v-if="detailed" class="flex flex-col border-t border-foreground/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
        <div>
          <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary">
            Where
          </p>
          <address class="m-0 mt-4 font-sans text-base font-normal not-italic leading-relaxed text-foreground/80">
            {{ practice.name }}<br>
            {{ practice.address.street }}<br>
            {{ practice.address.locality }}<br>
            {{ practice.address.postcode }}
          </address>
        </div>
        <div class="mt-6 border-t border-foreground/10 pt-6">
          <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary">
            When
          </p>
          <dl class="m-0 mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-sans text-base font-normal leading-relaxed text-foreground/80">
            <template v-for="g in hourGroups" :key="g.label">
              <dt>{{ g.label }}</dt>
              <dd class="m-0">{{ g.open && g.close ? `${formatTime(g.open)} – ${formatTime(g.close)}` : 'Closed' }}</dd>
            </template>
          </dl>
        </div>
      </div>

      <a v-else :href="practice.bookingHref" :class="BUTTON" class="shrink-0">
        Book an appointment
      </a>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { practice } from '../data/contact'

withDefaults(defineProps<{ detailed?: boolean }>(), { detailed: false })

const BUTTON = 'inline-flex w-fit items-center rounded-lg bg-primary px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-label text-white outline-none transition-colors duration-250 ease-out hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'

// Consecutive days with the same hours collapse to one row (Mon – Thu), the
// same grouping the footer's location card uses. Short day names keep the
// column narrow enough to sit beside the address.
const hourGroups = practice.hours.reduce<{ label: string, open: string | null, close: string | null }[]>((groups, d) => {
  const day = d.day.slice(0, 3)
  const last = groups[groups.length - 1]
  if (last && last.open === d.open && last.close === d.close) {
    const [start] = last.label.split(' – ')
    last.label = `${start} – ${day}`
  } else {
    groups.push({ label: day, open: d.open, close: d.close })
  }
  return groups
}, [])

function formatTime(t: string) {
  const [h = 0, m = 0] = t.split(':').map(Number)
  const period = h >= 12 ? 'pm' : 'am'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${h12}${period}` : `${h12}:${String(m).padStart(2, '0')}${period}`
}
</script>
