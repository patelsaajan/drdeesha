<template>
  <!-- Two cards straight under the hero: what Dr Deesha offers, and who she
       sees. Follows the hero in normal flow, then pins so the Meet panel
       (z-10) slides up over it as a curtain.

       Sticky by its *bottom* edge rather than its top: the section can be
       taller than the screen (always on a phone, where the cards stack), and a
       top-0 pin would freeze it before its lower half had been seen. `top` is
       set to min(0, viewport - height), so it scrolls until its last line is
       on screen and only then pins. -->
  <section
    id="services"
    ref="root"
    class="sticky z-[5] text-foreground"
    :style="{ top: `${stickyTop}px`, backgroundColor: usePrimaryTint(6) }"
  >
    <div class="mx-auto max-w-6xl px-4 pt-24 pb-28 sm:px-6 lg:pt-28 lg:pb-24">
      <header class="mx-auto max-w-2xl text-center">
        <p class="reveal m-0 font-display text-xs font-semibold uppercase tracking-eyebrow text-primary">
          How I can help
        </p>
        <h2 class="reveal m-0 mt-5 text-balance font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-heading tracking-heading">
          Care for every smile, at every stage.
        </h2>
      </header>

      <div class="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        <article
          v-for="card in cards"
          :key="card.id"
          class="reveal flex flex-col rounded-2xl p-7 shadow-card sm:p-9 lg:p-10"
          :class="card.dark ? 'text-white' : 'border border-primary/10 bg-white'"
          :style="card.dark ? { backgroundColor: usePrimaryTint(90) } : undefined"
          :aria-labelledby="`services-${card.id}`"
        >
          <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label" :class="card.dark ? 'text-white/85' : 'text-primary'">
            {{ card.eyebrow }}
          </p>
          <h3
            :id="`services-${card.id}`"
            class="m-0 mt-4 font-serif text-[clamp(1.5rem,2.2vw,2rem)] font-normal leading-snug tracking-heading"
          >
            {{ card.heading }}
          </h3>
          <p class="m-0 mt-3 font-sans text-base font-normal leading-relaxed" :class="card.dark ? 'text-white/90' : 'text-foreground/80'">
            {{ card.intro }}
          </p>

          <!-- What I offer reads as prose; Who it's for stays a scannable
               list. -->
          <div v-if="card.body" class="mt-8 border-t border-primary/10 pt-6">
            <p
              v-for="(para, n) in card.body"
              :key="n"
              class="m-0 mt-5 font-sans text-base font-normal leading-relaxed text-foreground/85 first:mt-0 lg:text-[1.0625rem]"
            >
              <template v-for="(run, r) in runsOf(para)" :key="r">
                <em v-if="run.emphasis" class="not-italic text-foreground underline decoration-accent decoration-1 underline-offset-4">{{ run.text }}</em>
                <template v-else>{{ run.text }}</template>
              </template>
            </p>
          </div>

          <ul v-else class="m-0 mt-8 list-none p-0">
            <li
              v-for="item in card.items"
              :key="item.title"
              class="flex gap-4 border-t border-white/15 py-4 last:pb-0"
            >
              <!-- Amber tick mark: the hero swash's accent, at the size of a
                   bullet. Decorative, so hidden from assistive tech. -->
              <span class="mt-2.5 block h-0.5 w-4 shrink-0 bg-accent" aria-hidden="true" />
              <span>
                <span class="block font-serif text-lg font-normal leading-snug tracking-heading">
                  {{ item.title }}
                </span>
                <span class="mt-1 block font-sans text-sm font-normal leading-relaxed text-white/85">
                  {{ item.detail }}
                </span>
              </span>
            </li>
          </ul>
        </article>
      </div>

      <BookingCta class="reveal mt-5 lg:mt-6" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AboutParagraph } from '../data/about'
import type { CareItem } from '../data/services'
import { audiences, offer } from '../data/services'

interface ServiceCard {
  id: string
  eyebrow: string
  heading: string
  intro: string
  /** Deep primary ground with white type, for contrast against its pair */
  dark?: boolean
  body?: AboutParagraph[]
  items?: CareItem[]
}

function runsOf(para: AboutParagraph) {
  const runs = typeof para === 'string' ? [para] : para
  return runs.map(run => (typeof run === 'string' ? { text: run, emphasis: false } : run))
}

const cards: ServiceCard[] = [
  {
    id: 'offer',
    eyebrow: 'What I offer',
    heading: 'General and cosmetic dentistry, under one roof.',
    intro: 'From routine care that keeps your mouth healthy to the treatments that change how you feel about your smile.',
    body: offer,
  },
  {
    id: 'audience',
    eyebrow: 'Who it\'s for',
    heading: 'Everyone is welcome in the chair.',
    intro: 'Whatever your age, your history with dentists or what you are hoping for, there is a place for you here.',
    items: audiences,
    dark: true,
  },
]

const root = ref<HTMLElement | null>(null)
const stickyTop = ref(0)

function measure() {
  const el = root.value
  if (!el) return
  stickyTop.value = Math.min(0, window.innerHeight - el.offsetHeight)
}

let ro: ResizeObserver | undefined
onMounted(() => {
  measure()
  ro = new ResizeObserver(measure)
  if (root.value) ro.observe(root.value)
  window.addEventListener('resize', measure)
})
onUnmounted(() => {
  ro?.disconnect()
  window.removeEventListener('resize', measure)
})

useSectionReveal(root)
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
  }
}
</style>
