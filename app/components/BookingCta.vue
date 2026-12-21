<template>
  <!-- The page's booking prompt, shared by the Services section and the end of
       About so the two can't drift apart. A full-width panel with a title and
       a line of reassurance on the left and the button on the right, stacking
       below sm. The button keeps the site's CTA convention: solid primary
       resolving to accent on hover. -->
  <aside
    class="flex w-full flex-col gap-6 rounded-2xl border border-primary/10 bg-white p-7 shadow-card sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10"
    aria-label="Book an appointment"
  >
    <div class="max-w-2xl">
      <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary/70">
        {{ practice.name }}<span class="mx-1.5 text-accent">·</span>{{ practice.location }}
      </p>
      <h3 class="m-0 mt-4 font-serif text-[clamp(1.5rem,2.4vw,2.125rem)] font-normal leading-snug tracking-heading text-foreground">
        Ready when you are.
      </h3>
      <p class="m-0 mt-3 font-sans text-base font-light leading-relaxed text-foreground/70">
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
</script>
