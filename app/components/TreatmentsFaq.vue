<template>
  <!-- Treatments, then FAQ + booking. Treatments run as three grouped
       columns (stacked below md). Below them the FAQ takes 60% and the
       booking card 40%, the card pinned beside the questions while they are
       read; below lg the two stack, FAQ first. Sits after About and closes
       the page body, so the practical questions are answered right beside
       the ask. Everything is plain text in the DOM (closed FAQ answers
       included), which is what search engines read; the FAQ is also
       described as FAQPage structured data. -->
  <section id="treatments" ref="root" class="relative z-20 bg-background text-foreground">
    <div class="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:pt-12">
      <div class="flex flex-col gap-20 lg:gap-28">

        <div>
          <header class="reveal">
            <p class="m-0 font-display text-xs font-semibold uppercase tracking-eyebrow text-primary">
              Treatment list
            </p>
            <h2 class="m-0 mt-5 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-heading tracking-heading">
              Dental treatments at Smart Smiles, Ystrad Mynach.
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

        <!-- Its own nav entry. The section's bottom padding lives here, not on
             the container, so the nav still reads FAQs until the footer takes
             over; scroll-mt lands the heading clear of the fixed nav. -->
        <div id="faq" class="scroll-mt-10 pb-16 lg:scroll-mt-28 lg:pb-28 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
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
            <!-- h3 > button + region, the standard accordion pattern, rather
                 than native <details>: <details> snaps open and shut, and its
                 height can't be transitioned reliably across browsers. The
                 answers stay in the HTML whether open or not, so search
                 engines still read them. One open at a time; the first starts
                 open so the pattern is obvious. -->
            <div
              v-for="(f, i) in faqs"
              :key="f.q"
              class="faq-item border-t border-foreground/10"
              :class="openIndex === i && 'is-open'"
            >
              <h3 class="m-0">
                <button
                  :id="`faq-trigger-${i}`"
                  type="button"
                  class="flex w-full cursor-pointer items-baseline justify-between gap-6 py-4 text-left font-serif text-lg font-normal leading-snug tracking-heading text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                  :aria-expanded="openIndex === i"
                  :aria-controls="`faq-panel-${i}`"
                  @click="toggle(i)"
                >
                  {{ f.q }}
                  <span class="faq-glyph relative block size-3 shrink-0 self-center text-primary" aria-hidden="true" />
                </button>
              </h3>
              <div
                :id="`faq-panel-${i}`"
                role="region"
                :aria-labelledby="`faq-trigger-${i}`"
                class="faq-panel grid"
              >
                <div class="min-h-0 overflow-hidden">
                  <p class="m-0 pb-5 font-sans text-base font-normal leading-relaxed text-foreground/80">
                    {{ f.a }}
                  </p>
                </div>
              </div>
            </div>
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
import { faqs, publishedFaqs, treatmentGroups } from '../data/faq'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)

// One open answer at a time: a single index is the whole state, so opening
// one closes the last by construction. Re-clicking the open one closes it.
const openIndex = ref<number | null>(0)
function toggle(i: number) {
  openIndex.value = openIndex.value === i ? null : i
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': publishedFaqs.map(f => ({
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

/* The row grows 0fr -> 1fr with the answer clipped inside it, the same
   height device the mobile nav and career deck use: `height: auto` can't be
   transitioned, and a fixed max-height either clips the longest answer or
   coasts through empty space. The answer fades a beat behind the growth, so
   a half-open panel reads as arriving rather than as text sliced by the clip
   line. visibility keeps a closed answer out of the tab order and away from
   screen readers; it flips only after the close has finished. */
.faq-panel {
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.faq-item.is-open .faq-panel {
  grid-template-rows: 1fr;
}
.faq-panel > div {
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.25s ease, visibility 0s linear 0.45s;
}
.faq-item.is-open .faq-panel > div {
  visibility: visible;
  opacity: 1;
  transition: opacity 0.35s ease 0.08s, visibility 0s;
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
.faq-item.is-open .faq-glyph::after {
  transform: scaleY(0);
}

@media (prefers-reduced-motion: reduce) {
  .faq-panel,
  .faq-panel > div,
  .faq-item.is-open .faq-panel > div,
  .faq-glyph::before,
  .faq-glyph::after {
    transition: none;
  }
}
</style>
