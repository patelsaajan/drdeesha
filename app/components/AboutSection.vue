<template>
  <!-- Shares the page-white ground of the Process section below, so the deep
       Meet panel above reads as one saturated block and the page returns to
       light from here down. -->
  <section id="about" ref="root" class="relative z-20 bg-background text-foreground">
    <!-- Every topic is on the page at once, set faint, and the one crossing
         the middle of the screen lifts to full strength as it passes. On
         desktop the left column (heading and topic rail) pins for the ride
         while the right column scrolls past it; below lg the rail drops out
         and the topics simply stack, each carrying its own number and label.
         A detailed booking panel (address, hours, button) closes the section
         at full width, straight above the contact footer. -->
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-x-16 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">

      <!-- Left: pinned on desktop -->
      <div class="pt-24 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:py-0">
        <header class="reveal">
          <p class="m-0 font-display text-xs font-semibold uppercase tracking-eyebrow text-primary">
            About your dentist
          </p>
          <h2 class="m-0 mt-5 max-w-xl font-serif text-[clamp(2rem,3vw,2.75rem)] font-normal leading-heading tracking-heading">
            The details, if you want them.
          </h2>
        </header>

        <!-- Titles are buttons: one click centres that topic on screen, and
             the scrollspy takes it from there. -->
        <nav aria-label="About topics" class="mt-12 hidden lg:block">
          <button
            v-for="(topic, i) in aboutTopics"
            :key="topic.id"
            type="button"
            class="group flex w-full cursor-pointer items-baseline gap-4 border-t border-foreground/10 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
            :aria-current="i === active ? 'true' : undefined"
            @click="jumpTo(i)"
          >
            <span
              class="font-display text-xs font-semibold tracking-label tabular-nums transition-colors duration-300"
              :class="i === active ? 'text-primary' : 'text-foreground/60'"
            >
              0{{ i + 1 }}
            </span>
            <span
              class="font-serif text-[clamp(1.15rem,1.6vw,1.45rem)] font-normal leading-snug tracking-heading transition-colors duration-300"
              :class="i === active ? 'text-foreground' : 'text-foreground/65 group-hover:text-foreground/80'"
            >
              {{ topic.label }}
            </span>
          </button>
        </nav>
      </div>

      <!-- Right: scrolls past the pinned left. The top and bottom padding
           on desktop let the first and last topics reach the middle of the
           screen, where the spotlight picks them up. -->
      <div class="pt-12 pb-16 lg:pt-[38dvh] lg:pb-[14dvh]">
        <article
          v-for="(topic, i) in aboutTopics"
          :key="topic.id"
          :ref="el => { if (el) topicEls[i] = el as HTMLElement }"
          class="about-topic border-t border-foreground/10 py-10 first:border-t-0 first:pt-0 lg:border-t-0 lg:py-[9dvh] lg:first:pt-0"
          :class="i === active && 'is-active'"
        >
          <p class="m-0 flex items-baseline gap-3 font-display text-2xs font-semibold uppercase tracking-label text-foreground/70">
            <span class="text-primary tabular-nums lg:hidden">0{{ i + 1 }}</span>
            <span><span class="lg:hidden">{{ topic.label }} · </span>{{ topic.hint }}</span>
          </p>
          <h3 class="m-0 mt-4 max-w-xl font-serif text-[clamp(1.6rem,2.4vw,2.25rem)] font-normal leading-snug tracking-heading">
            {{ topic.heading }}
          </h3>
          <p
            v-for="(para, n) in topic.body"
            :key="n"
            class="m-0 mt-5 max-w-xl font-sans text-base font-normal leading-relaxed text-foreground/85 lg:text-lg"
          >
            <template v-for="(run, r) in runsOf(para)" :key="r">
              <em v-if="run.emphasis" :class="EMPHASIS">{{ run.text }}</em>
              <template v-else>{{ run.text }}</template>
            </template>
          </p>

        </article>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:pb-28">
      <BookingCta detailed class="reveal" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AboutParagraph } from '../data/about'
import { aboutTopics } from '../data/about'
// The one emphasis device this section uses: a hairline amber rule under the
// marked phrase, offset clear of the descenders. It borrows the hero's stroke
// beneath "smile" rather than inventing a second accent, and stays off weight
// and colour so a marked phrase reads as a glance-catcher in the paragraph
// instead of a link or a call to action. Held in a constant because the body
// copy is drawn in a loop and the rule must stay identical across topics. The element itself
// is <em>, since this is stress emphasis in running prose; not-italic drops
// the browser default, because a slanted face is the Meet pull-quote's voice
// and would read as a second, competing device here.
const EMPHASIS = 'not-italic underline decoration-accent decoration-1 underline-offset-4'

// Flattens a paragraph to a single shape the template can walk, so plain
// string copy (every topic but "approach") needs no wrapper in the data.
function runsOf(para: AboutParagraph) {
  const runs = typeof para === 'string' ? [para] : para
  return runs.map(run => (typeof run === 'string' ? { text: run, emphasis: false } : run))
}

const root = ref<HTMLElement | null>(null)
// Indexed by topic, not collected by a v-for array ref: Vue doesn't promise
// those arrive in source order, and the scrollspy relies on order.
const topicEls: HTMLElement[] = []
const active = ref(0)

useSectionReveal(root, { stagger: 0.12 })

// Scrollspy: the active topic is the last one whose top has crossed the
// pivot line a little below the middle of the screen. "Last crossed" rather
// than "nearest" so a topic taller than the gap between pivots still holds
// the spotlight for its whole read. Plain rAF-coalesced scroll listener; Vue
// only re-renders when the index actually changes.
const PIVOT = 0.55
let raf = 0
function onScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const line = window.innerHeight * PIVOT
    let next = 0
    topicEls.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= line) next = i
    })
    active.value = next
  })
}

// A rail title centres its topic on screen; the scrollspy does the rest.
function jumpTo(i: number) {
  topicEls[i]?.scrollIntoView({ block: 'center' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<style scoped>
/* Start hidden only where we'll animate; reduced-motion keeps everything visible. */
@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
  }
}

/* Spotlight: every topic is always on the page, held faint until it is
   the one being read. Opacity only, so the layout never moves as the
   spotlight passes; the slow ease is what makes it read as the text coming
   up to meet you rather than switching on. */
.about-topic {
  opacity: 0.4;
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.about-topic.is-active {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .about-topic {
    transition: none;
  }
}
</style>
