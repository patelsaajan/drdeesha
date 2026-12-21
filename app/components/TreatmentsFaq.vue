<template>
  <!-- Treatments, then FAQ + booking. Treatments run as three grouped
       columns (stacked below md). Below them the FAQ takes 60% and the
       booking card 40%, the card pinned beside the questions while they are
       read; below lg the two stack, FAQ first. Sits after About and closes
       the page body, so the practical questions are answered right beside
       the ask. Everything is plain text in the DOM (the FAQ uses native
       <details>), which is what search engines read; the FAQ is also
       described as FAQPage structured data. -->
  <section id="faq" ref="root" class="relative z-20 bg-background text-foreground">
    <div class="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:pt-12 lg:pb-28">
      <div class="flex flex-col gap-20 lg:gap-28">

        <div>
          <header class="reveal">
            <p class="m-0 font-display text-xs font-semibold uppercase tracking-eyebrow text-primary">
              Dental treatments
            </p>
            <h2 class="m-0 mt-5 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-heading tracking-heading">
              Treatments at Smart Smiles, Ystrad Mynach.
            </h2>
          </header>
          <!-- One column per group, each under a ruled label, so the eye
               lands on a group first and a treatment second. Titles are bold
               sans rather than the display serif: at list size the sans is
               the easier one to scan down. -->
          <div class="reveal mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            <div v-for="g in treatmentGroups" :key="g.name">
              <h3 class="m-0 border-b-2 border-primary pb-3 font-display text-sm font-semibold uppercase tracking-label text-primary">
                {{ g.name }}
              </h3>
              <ul class="m-0 list-none p-0">
                <li v-for="t in g.items" :key="t.title" class="border-b border-foreground/10 py-4">
                  <p class="m-0 font-sans text-lg font-semibold text-foreground">{{ t.title }}</p>
                  <p class="m-0 mt-1 font-sans text-[0.9375rem] font-normal leading-relaxed text-foreground/80">{{ t.detail }}</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <header class="reveal">
            <p class="m-0 font-display text-xs font-semibold uppercase tracking-eyebrow text-primary">
              FAQ
            </p>
            <h2 class="m-0 mt-5 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-heading tracking-heading">
              Questions patients often ask.
            </h2>
          </header>
          <div class="reveal mt-10">
            <!-- Native <details>: keyboard and screen-reader support for free,
                 and the answers stay in the HTML whether open or not. The first
                 one starts open so the pattern is obvious. -->
            <details
              v-for="(f, i) in faqs"
              :key="f.q"
              class="faq-item group border-t border-foreground/10"
              :open="i === 0"
            >
              <summary class="flex cursor-pointer list-none items-baseline justify-between gap-6 py-4 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset">
                <h3 class="m-0 font-serif text-lg font-normal leading-snug tracking-heading">
                  {{ f.q }}
                </h3>
                <span class="faq-glyph relative block size-3 shrink-0 self-center text-primary" aria-hidden="true" />
              </summary>
              <p class="m-0 pb-5 font-sans text-base font-normal leading-relaxed text-foreground/80">
                {{ f.a }}
              </p>
            </details>
          </div>
        </div>

        <!-- Pinned under the nav on desktop so the ask stays in view while
             the questions are opened and read. -->
        <BookingCta detailed class="reveal lg:sticky lg:top-28" />
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { faqs, treatmentGroups } from '../data/faq'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqs.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
        })),
      }),
    },
  ],
})
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
  }
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

/* Plus folding into a minus, the same glyph the site uses elsewhere for
   "this is open". */
.faq-glyph::before,
.faq-glyph::after {
  content: "";
  position: absolute;
  background: currentColor;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.faq-glyph::before {
  top: 50%;
  right: 0;
  left: 0;
  height: 1.5px;
  margin-top: -0.75px;
}
.faq-glyph::after {
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1.5px;
  margin-left: -0.75px;
}
.faq-item[open] .faq-glyph::after {
  transform: scaleY(0);
}

@media (prefers-reduced-motion: reduce) {
  .faq-glyph::before,
  .faq-glyph::after {
    transition: none;
  }
}
</style>
