<template>
  <!-- Two cases written up in full, between About and Treatments: by this
       point the patient knows who Dr Deesha is, and this shows what a
       cosmetic treatment with her actually involves, step by step, before
       the treatments list and the booking card. The Selected work mosaic
       higher up is the gallery; this is the explanation.

       Tinted ground with white cards, the same pairing as the Services
       section, so it reads as a band between the two white sections either
       side. The before and after sit side by side as plain images rather
       than the drawer's drag slider: a slider this size traps the scroll
       gesture on a phone, and a fixed pair can be taken in at a glance. -->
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
          with what I did at each step.
        </p>
      </header>

      <div class="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        <article
          v-for="c in featuredCases"
          :key="c.study.title"
          class="reveal flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-card"
        >
          <!-- Before | after. Each image keeps the 3:2 window the pair was
               registered to, so the two halves show the same teeth at the
               same scale. -->
          <div class="grid grid-cols-2 gap-px bg-white">
            <figure v-for="phase in (['before', 'after'] as const)" :key="phase" class="relative m-0 aspect-3/2 bg-foreground/5">
              <NuxtImg
                :src="c.study[phase]"
                :alt="phase === 'before'
                  ? `Before ${c.study.title.toLowerCase()}: the patient's teeth at the start of treatment`
                  : `After ${c.study.title.toLowerCase()} by Dr Deesha, cosmetic dentist at ${practice.name}, ${practice.location}`"
                sizes="100vw sm:50vw lg:25vw"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover"
              />
              <figcaption class="absolute top-3 left-3 rounded-md bg-white/90 px-2.5 py-1 font-display text-2xs font-semibold uppercase tracking-label text-primary">
                {{ phase }}
              </figcaption>
            </figure>
          </div>

          <div class="flex flex-1 flex-col p-7 sm:p-9">
            <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary">
              {{ c.study.treatment }}
            </p>
            <h3 class="m-0 mt-3 font-serif text-[clamp(1.5rem,2.2vw,2rem)] font-normal leading-snug tracking-heading">
              {{ c.study.title }}
            </h3>
            <p class="m-0 mt-3 font-sans text-base font-normal leading-relaxed text-foreground/80">
              {{ c.summary }}
            </p>

            <p class="m-0 mt-7 font-display text-2xs font-semibold uppercase tracking-label text-primary">
              What I did
            </p>
            <ol class="m-0 mt-3 list-none p-0">
              <li
                v-for="(step, n) in c.steps"
                :key="n"
                class="flex gap-4 border-t border-foreground/10 py-3"
              >
                <span class="font-display text-sm font-semibold tracking-label text-primary tabular-nums">0{{ n + 1 }}</span>
                <span class="font-sans text-base font-normal leading-relaxed text-foreground/85">{{ step }}</span>
              </li>
            </ol>

            <dl class="m-0 mt-auto grid grid-cols-3 gap-4 border-t border-foreground/10 pt-6">
              <div v-for="fact in c.study.meta" :key="fact.label">
                <dt class="font-display text-3xs uppercase tracking-label text-foreground/70">
                  {{ fact.label }}
                </dt>
                <dd class="m-0 mt-1 font-sans text-base font-semibold text-foreground">
                  {{ fact.value }}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      </div>

      <BookingCta
        class="reveal mt-5 lg:mt-6"
        title="A smile makeover starts with a conversation."
        :body="`Book a cosmetic dentistry consultation at ${practice.name} in ${practice.location}. We'll look at your teeth together and talk through what's realistic, what it involves and what it costs.`"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { featuredCases } from '../data/cases'
import { practice } from '../data/contact'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
  }
}
</style>
