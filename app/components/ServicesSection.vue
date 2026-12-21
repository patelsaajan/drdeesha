<template>
  <!-- Two cards straight under the hero: what Dr Deesha offers, and who she
       sees. Sits at z-[5], between the hero's z-0 and the Meet panel's z-10,
       so it slides up over the pinned hero as a curtain and then holds still
       while Meet slides up over it in turn — the same layering the page
       already uses, one more layer deep.

       Sticky by its *bottom* edge rather than its top: the section can be
       taller than the screen (always on a phone, where the cards stack), and a
       top-0 pin would freeze it before its lower half had been seen. `top` is
       set to min(0, viewport - height), so it scrolls until its last line is
       on screen and only then pins. -->
  <section
    id="services"
    ref="root"
    class="sticky z-[5] bg-background text-foreground"
    :style="{ top: `${stickyTop}px` }"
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
          class="reveal flex flex-col rounded-2xl border border-primary/10 p-7 sm:p-9 lg:p-10"
          :style="{ backgroundColor: usePrimaryTint(card.tint) }"
          :aria-labelledby="`services-${card.id}`"
        >
          <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-primary/70">
            {{ card.eyebrow }}
          </p>
          <h3
            :id="`services-${card.id}`"
            class="m-0 mt-4 font-serif text-[clamp(1.5rem,2.2vw,2rem)] font-normal leading-snug tracking-heading"
          >
            {{ card.heading }}
          </h3>
          <p class="m-0 mt-3 font-sans text-base font-light leading-relaxed text-foreground/70">
            {{ card.intro }}
          </p>

          <ul class="m-0 mt-8 list-none p-0">
            <li
              v-for="item in card.items"
              :key="item.title"
              class="flex gap-4 border-t border-primary/10 py-4 last:pb-0"
            >
              <!-- Amber tick mark: the hero swash's accent, at the size of a
                   bullet. Decorative, so hidden from assistive tech. -->
              <span class="mt-2.5 block h-0.5 w-4 shrink-0 bg-accent" aria-hidden="true" />
              <span>
                <span class="block font-serif text-lg font-normal leading-snug tracking-heading">
                  {{ item.title }}
                </span>
                <span class="mt-1 block font-sans text-sm font-light leading-relaxed text-foreground/65">
                  {{ item.detail }}
                </span>
              </span>
            </li>
          </ul>
        </article>
      </div>

      <BookingCta class="reveal mt-14" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { audiences, services } from '../data/services'

const cards = [
  {
    id: 'offer',
    eyebrow: 'What I offer',
    heading: 'General and cosmetic dentistry, under one roof.',
    intro: 'From routine care that keeps your mouth healthy to the treatments that change how you feel about your smile.',
    items: services,
    tint: 4,
  },
  {
    id: 'audience',
    eyebrow: 'Who it\'s for',
    heading: 'Everyone is welcome in the chair.',
    intro: 'Whatever your age, your history with dentists or what you are hoping for, there is a place for you here.',
    items: audiences,
    tint: 8,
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
