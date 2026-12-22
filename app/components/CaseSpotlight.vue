<template>
  <!-- Two cases written up in full, between About and Treatments: by this
       point the patient knows who Dr Deesha is, and this shows what a
       cosmetic treatment with her actually involves, step by step, before
       the treatments list and the booking card. The Selected work mosaic
       higher up is the gallery; this is the explanation.

       Tinted ground with white cards, the same pairing as the Services
       section, so it reads as a band between the two white sections either
       side. Each card opens with the same drag slider the gallery drawer
       uses, run edge to edge so the photograph is as large as the card
       allows.

       Alignment. From lg the two cards sit side by side, and their copy is
       never the same length: one summary runs a line longer, one stat label
       wraps, one step is a single line. Left alone, every row below the
       first difference drifts out of step with its neighbour. So each card
       is a subgrid of the pair's grid (rows: photo, heading, summary,
       stats, list label, then one row per step) and the rows are sized by
       whichever card needs more. Rules, labels and numbers then line up
       straight across the pair. Below lg the cards stack and are plain
       blocks. -->
  <section
    id="case-studies"
    ref="root"
    class="relative z-20 text-foreground"
    :style="{ backgroundColor: usePrimaryTint(6) }"
  >
    <div class="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-28">
      <header class="max-w-3xl">
        <p class="reveal m-0 font-display text-xs font-semibold uppercase tracking-eyebrow text-primary">
          Case studies
        </p>
        <h2 class="reveal m-0 mt-5 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-heading tracking-heading">
          Smile makeovers by your cosmetic dentist in {{ practice.location }}.
        </h2>
        <p class="reveal m-0 mt-4 font-sans text-base font-normal leading-relaxed text-foreground/80 lg:text-lg">
          Two recent cosmetic dentistry cases from my chair at {{ practice.name }},
          with what I did at each step. Drag across a photo to compare before and after.
        </p>
      </header>

      <div class="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-0">
        <article
          v-for="c in featuredCases"
          :key="c.study.title"
          class="case-card reveal overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-card lg:grid lg:grid-rows-subgrid"
        >
          <BeforeAfterSlider
            :before="c.study.before"
            :after="c.study.after"
            :label="`${c.study.title} by Dr Deesha, cosmetic dentist at ${practice.name}, ${practice.location}`"
            sizes="100vw lg:50vw"
            flush
          />

          <div class="px-7 pt-8 sm:px-9">
            <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary">
              {{ c.study.treatment }}
            </p>
            <h3 class="m-0 mt-3 font-serif text-[clamp(1.5rem,2.2vw,2rem)] font-normal leading-snug tracking-heading">
              {{ c.study.title }}
            </h3>
          </div>

          <p class="m-0 px-7 pt-3 font-sans text-base font-normal leading-relaxed text-foreground/80 sm:px-9">
            {{ c.summary }}
          </p>

          <!-- Stats. Two grid rows, labels over values, filled column by
               column: a label that wraps to two lines (Composite Veneers)
               makes the whole label row two lines tall, the short labels
               sit on its bottom edge, and the three values stay on one
               line. The block fills its subgrid row and packs to the bottom,
               so the rules, labels and values line up across the two cards
               as well. -->
          <div class="flex flex-col px-7 pt-7 sm:px-9">
            <dl class="m-0 grid flex-1 content-end auto-cols-fr grid-flow-col grid-rows-[auto_auto] gap-x-4 gap-y-1 border-y border-foreground/10 py-5">
              <template v-for="fact in c.study.meta" :key="fact.label">
                <dt class="self-end font-display text-3xs uppercase tracking-label text-foreground/70">
                  {{ fact.label }}
                </dt>
                <dd class="m-0 font-sans text-base font-semibold text-foreground">
                  {{ fact.value }}
                </dd>
              </template>
            </dl>
          </div>

          <p class="m-0 px-7 pt-7 pb-3 font-display text-2xs font-semibold uppercase tracking-label text-primary sm:px-9">
            What I did
          </p>
          <ol class="case-steps m-0 list-none px-7 pb-8 sm:px-9 lg:grid lg:grid-rows-subgrid">
            <li
              v-for="(step, n) in c.steps"
              :key="n"
              class="flex items-baseline gap-4 border-t border-foreground/10 py-3"
            >
              <span class="font-display text-sm font-semibold tracking-label text-primary tabular-nums">0{{ n + 1 }}</span>
              <span class="font-sans text-base font-normal leading-relaxed text-foreground/85">{{ step }}</span>
            </li>
          </ol>
        </article>
      </div>

      <BookingCta
        slim
        class="reveal mt-5 lg:mt-6"
        title="A smile makeover starts with a conversation."
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { featuredCases } from '../data/cases'
import { practice } from '../data/contact'

// Steps per card, for the subgrid row spans in the styles. Taken from the
// longest list so a case with fewer steps would still leave its rows empty
// in place and keep the pair aligned.
const stepRows = Math.max(...featuredCases.map(c => c.steps.length))

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<style scoped>
/* Row counts for the subgrid described at the top of the template. Every
   featured case has the same number of steps, which is what lets the two
   lists share rows; stepRows in the script is that number. */
@media (min-width: 64rem) {
  .case-card {
    grid-row: span calc(5 + v-bind(stepRows));
  }

  .case-steps {
    grid-row: span v-bind(stepRows);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
  }
}
</style>
