<template>
  <!-- The page's booking prompt, in three forms so the wording and button can't
       drift apart.

       Default (under the Services cards): a full-width white panel, title and
       a line of reassurance on the left, button on the right.

       `slim` (under the Case studies cards): title and button only, on the
       same deep primary ground as `detailed`. The cards above it have
       already done the explaining.

       `detailed` (beside the FAQ, 40% column): a tall card on the deep
       primary ground the Meet panel and the "Who it's for" card use, carrying
       how booking works, then Where and When as ruled rows, then the button.
       White type clears AAA on this ground; the button inverts to white so it
       stays the loudest thing on the card, resolving to accent on hover like
       every other CTA. -->
  <aside
    v-if="detailed"
    class="w-full rounded-2xl p-7 text-white shadow-card sm:p-9 lg:p-10"
    :style="{ backgroundColor: usePrimaryTint(90) }"
    aria-label="Book an appointment"
  >
    <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-white/85">
      Book a dental appointment
    </p>
    <h2 class="m-0 mt-4 font-serif text-[clamp(1.5rem,2.2vw,2rem)] font-normal leading-snug tracking-heading">
      Booking a dentist in {{ practice.location }} is the easy part.
    </h2>
    <p class="m-0 mt-4 font-sans text-base font-normal leading-relaxed text-white/90">
      Book online through {{ practice.name }}' portal and pick a time that
      suits you, or call or pop into reception and the team will find you a
      slot. New patients are always welcome: mention you'd like to see me and
      you'll be booked in with me directly.
    </p>

    <div class="mt-7 border-t border-white/15 pt-6">
      <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-accent">
        Where
      </p>
      <address class="m-0 mt-3 font-sans text-base font-normal not-italic leading-relaxed text-white/90">
        {{ practice.name }}, {{ practice.address.street }}<br>
        {{ practice.address.locality }}, {{ practice.address.postcode }}
      </address>
    </div>

    <div class="mt-6 border-t border-white/15 pt-6">
      <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-accent">
        When
      </p>
      <dl class="m-0 mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-sans text-base font-normal leading-relaxed text-white/90">
        <template v-for="g in hourGroups" :key="g.label">
          <dt>{{ g.label }}</dt>
          <dd class="m-0">{{ g.open && g.close ? `${formatTime(g.open)} – ${formatTime(g.close)}` : 'Closed' }}</dd>
        </template>
      </dl>
      <p class="m-0 mt-3 font-sans text-sm font-normal leading-relaxed text-white/80">
        {{ practice.dentistDaysNote }}
      </p>
    </div>

    <a
      :href="practice.bookingHref"
      class="mt-8 flex w-full items-center justify-center rounded-lg bg-white px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-label text-primary outline-none transition-colors duration-250 ease-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
    >
      Book an appointment
    </a>
  </aside>

  <aside
    v-else-if="slim"
    class="flex w-full flex-col gap-6 rounded-2xl p-7 text-white shadow-card sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10"
    :style="{ backgroundColor: usePrimaryTint(90) }"
    aria-label="Book an appointment"
  >
    <h3 class="m-0 font-serif text-[clamp(1.5rem,2.4vw,2.125rem)] font-normal leading-snug tracking-heading">
      {{ title }}
    </h3>
    <a
      :href="practice.bookingHref"
      class="inline-flex w-fit shrink-0 items-center rounded-lg bg-white px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-label text-primary outline-none transition-colors duration-250 ease-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
    >
      Book an appointment
    </a>
  </aside>

  <aside
    v-else
    class="flex w-full flex-col gap-6 rounded-2xl border border-primary/10 bg-white p-7 shadow-card sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10"
    aria-label="Book an appointment"
  >
    <div class="max-w-2xl">
      <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary">
        {{ practice.name }}<span class="mx-1.5 text-accent">·</span>{{ practice.location }}
      </p>
      <h3 class="m-0 mt-4 font-serif text-[clamp(1.5rem,2.4vw,2.125rem)] font-normal leading-snug tracking-heading text-foreground">
        {{ title }}
      </h3>
      <p class="m-0 mt-3 font-sans text-base font-normal leading-relaxed text-foreground/80">
        Whether it's a check-up you've been putting off or the smile you've been
        thinking about for years, book a visit and we'll take it from there, at
        your pace.
      </p>
    </div>

    <a
      :href="practice.bookingHref"
      class="inline-flex w-fit shrink-0 items-center rounded-lg bg-primary px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-label text-white outline-none transition-colors duration-250 ease-out hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      Book an appointment
    </a>
  </aside>
</template>

<script setup lang="ts">
import { practice } from '../data/contact'

// title applies to the default and slim panels, so a section can word the ask
// for its own context while the layout and button stay shared.
withDefaults(defineProps<{ detailed?: boolean, slim?: boolean, title?: string }>(), {
  detailed: false,
  slim: false,
  title: 'Ready when you are.',
})

// Consecutive days with the same hours collapse to one row (Mon – Thu), the
// same grouping the footer's location card uses.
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
