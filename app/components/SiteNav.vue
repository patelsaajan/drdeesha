<template>
  <!-- Brand mark. The nav pill is pinned hard against the right edge, so the
       wordmark takes the opposite corner and gives the page its top-left
       anchor. Bare rather than shelled in the nav's frosted pill, so the
       wordmark reads as the mark itself and not as another control. Doubles
       as the jump home. Desktop only: on a phone it sits over the hero's
       first card and crowds a screen that has the bottom bar for navigation
       already. -->
  <button
    type="button"
    aria-label="Dr Deesha Dental — back to top"
    class="fixed top-6 left-6 z-40 hidden cursor-pointer items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 lg:flex"
    @click="jumpTo('home')"
  >
    <!-- width caps the served variants (288w/576w for 1x/2x — the footer's
         lockup uses the same pair, so the two share one cached file) instead
         of preloading the full 1255px original, which was ~3x the bytes the
         144px slot can ever show. -->
    <NuxtImg
      src="/images/logo/dr-deesha-logo.webp"
      alt="Dr Deesha Dental"
      width="288"
      height="108"
      preload
      class="h-auto w-28 lg:w-36"
    />
  </button>

  <!-- Light frosted pill, anchored to the right edge. Two-part rhythm:
       - Rest: one stationary chip sits directly left of a fixed Book Now
         button. Neither ever moves or restyles as you scroll — a section
         change is told entirely by the odometer inside the chip (the old
         label ticks out, the new one ticks in) over an unchanging tint.
       - Hover: the chip folds away while the section list unfurls leftward
         from the Book Now anchor, each item cascading in on a stagger,
         the current one carrying the highlight.
       Sections keep their true page order; each is its own grid column that
       collapses to a real `0fr` (not a flex-basis trick that leaves a width
       sliver behind and shoves Book Now off the true edge).
       Desktop only — hover has no meaning on touch, so under lg the bottom
       bar further down takes over. -->
  <nav
    class="site-nav fixed top-6 right-6 z-40 hidden h-11 w-fit items-stretch overflow-hidden rounded-lg border border-black/8 bg-white/55 text-foreground shadow-lift backdrop-blur-md lg:flex"
    @mouseenter="expanded = true"
    @mouseleave="expanded = false"
  >
    <div
      v-for="(section, i) in desktopMenu"
      :key="section.id"
      class="site-item grid h-full min-w-0 overflow-hidden"
      :style="{
        gridTemplateColumns: expanded ? 'minmax(0, 1fr)' : 'minmax(0, 0fr)',
        transitionDelay: staggerDelay(i),
      }"
    >
      <button
        type="button"
        class="site-btn flex h-full min-w-0 cursor-pointer items-center justify-start overflow-hidden whitespace-nowrap px-4 font-display text-2xs font-semibold uppercase tracking-label"
        :class="[
          section.id === current.id ? 'bg-primary/12 text-primary' : 'bg-transparent text-foreground/70 hover:text-foreground',
          expanded && i > 0 && 'border-l border-black/8',
        ]"
        :style="{
          opacity: expanded ? 1 : 0,
          transitionDelay: staggerDelay(i),
        }"
        @click="jumpTo(section.id)"
      >
        {{ section.label }}
      </button>
    </div>

    <!-- Rest-state chip: a stationary window that never moves or changes
         tint — section changes read purely as the odometer roll inside it.
         Its width comes from a JS measurement of the incoming label (the
         measurer span below reports it) and is transitioned, so the chip
         glides between word lengths in step with the roll instead of
         snapping. Until the first measurement (SSR / pre-mount) an
         invisible in-flow sizer holds the width. Folds away while the
         hover list above has the floor. -->
    <div
      class="site-item grid h-full min-w-0 overflow-hidden"
      :style="{ gridTemplateColumns: expanded ? 'minmax(0, 0fr)' : 'minmax(0, 1fr)' }"
    >
      <button
        type="button"
        class="site-btn flex h-full min-w-0 cursor-pointer items-center justify-start overflow-hidden whitespace-nowrap bg-primary/12 px-4 font-display text-2xs font-semibold uppercase tracking-label text-primary"
        :style="{ opacity: expanded ? 0 : 1 }"
        @click="jumpTo(current.id)"
      >
        <span
          class="site-tick relative block h-3 overflow-hidden"
          :style="tickWidth != null ? { width: `${tickWidth}px` } : undefined"
        >
          <span ref="measureEl" aria-hidden="true" class="invisible absolute left-0 top-0 w-max leading-none">{{ current.label }}</span>
          <span v-if="tickWidth == null" aria-hidden="true" class="invisible block leading-none">{{ current.label }}</span>
          <Transition :name="tickDirection === 'up' ? 'tick-up' : 'tick-down'">
            <span :key="current.id" class="absolute inset-0 flex items-center justify-start">
              {{ current.label }}
            </span>
          </Transition>
        </span>
      </button>
    </div>

    <UButton
      :href="practice.bookingHref"
      variant="solid"
      color="primary"
      class="site-nav-book h-full shrink-0 cursor-pointer rounded-l-none rounded-r-lg border-l border-black/8 bg-primary! px-6 text-white! transition-colors duration-200 hover:bg-accent! hover:text-primary!"
    >
      Book Now
    </UButton>
  </nav>

  <!-- Mobile: the same frosted pill, docked along the bottom edge where the
       thumb actually is. Menu holds the left edge and Book Now takes the
       width to its right; tapping Menu slides the section list up out of the
       bar, items then inking in bottom-first — the vertical cousin of the
       desktop unfurl. -->
  <div
    v-if="menuOpen"
    class="fixed inset-0 z-30 lg:hidden"
    aria-hidden="true"
    @click="menuOpen = false"
  />

  <nav
    aria-label="Sections"
    class="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-40 lg:hidden"
  >
    <!-- The fold is only a clip window: its row collapses to a real 0fr so a
         closed menu costs no layout and no tap target, and its bottom edge is
         welded to the bar's top, which is the line the sheet is cut off at
         while it's still on its way up. The sheet is pinned to the *bottom*
         of that window (flex + justify-end) rather than flowing from its top,
         so the growing row can't drag it along: the sheet keeps its resting
         place and its own transform owns every pixel of the travel. -->
    <div class="menu-fold grid" :class="menuOpen && 'is-open'">
      <div class="flex min-h-0 flex-col justify-end overflow-hidden">
        <ul id="mobile-menu" class="menu-sheet m-0 mb-2 max-h-[calc(100dvh-7rem)] shrink-0 list-none overflow-y-auto rounded-lg border border-black/8 bg-white/85 p-1.5 shadow-lift backdrop-blur-md">
          <li v-for="(section, i) in phoneMenu" :key="section.id">
            <button
              type="button"
              class="menu-item flex min-h-11 w-full cursor-pointer items-center rounded-md px-4 font-display text-2xs font-semibold uppercase tracking-label"
              :class="section.id === current.id ? 'bg-primary/12 text-primary' : 'text-foreground/75'"
              :style="{ transitionDelay: menuStagger(i) }"
              @click="jumpTo(section.id)"
            >
              {{ section.label }}
            </button>
          </li>
        </ul>
      </div>
    </div>

    <!-- Menu is a compact control on the left; Book Now takes the rest of the
         bar on the right. Booking is the page's one job and the hero's own
         CTA is desktop-only, so on a phone this button carries the width
         rather than sitting as an equal sibling to navigation. -->
    <div class="flex h-13 items-stretch overflow-hidden rounded-lg border border-black/8 bg-white/55 text-foreground shadow-lift backdrop-blur-md">
      <button
        type="button"
        class="flex shrink-0 cursor-pointer items-center gap-3 px-5 font-display text-2xs font-semibold uppercase tracking-label text-foreground"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        @click="menuOpen = !menuOpen"
      >
        <span class="menu-glyph relative block h-2.5 w-3.5 shrink-0" :class="menuOpen && 'is-open'" aria-hidden="true" />
        Menu
      </button>

      <UButton
        :href="practice.bookingHref"
        variant="solid"
        color="primary"
        class="site-nav-book h-full min-w-0 flex-1 cursor-pointer justify-center rounded-l-none rounded-r-lg border-l border-black/8 bg-primary! px-6 text-sm! font-semibold text-white! transition-colors duration-200 hover:bg-accent! hover:text-primary!"
      >
        Book Now
      </UButton>
    </div>
  </nav>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { practice } from '../data/contact'
import { sectionAnchors, siteSections as sections } from '../data/sections'

// The two menus list a subset; the resting chip can name any section.
const desktopMenu = sections.filter(s => !s.menu)
const phoneMenu = sections.filter(s => s.menu !== 'none')

const currentId = ref(sections[0]!.id)
const current = computed(() => sections.find(s => s.id === currentId.value) ?? sections[0]!)

// `expanded` drives the width/opacity unfurl. The active section carries its
// highlight at all times (including the compact state), so there's no separate
// deferred-highlight state to track.
const expanded = ref(false)

// Mobile bottom bar's unfolded section list.
const menuOpen = ref(false)

const STAGGER_MS = 55
const MENU_STAGGER_MS = 40

function reduceMotion() {
  return import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Unfurl reads as rolling out from behind Book Now: the rightmost section
// moves first, the leftmost last. On collapse everything closes together.
function staggerDelay(i: number) {
  if (!expanded.value || reduceMotion()) return '0ms'
  return `${(desktopMenu.length - 1 - i) * STAGGER_MS}ms`
}

// The mobile sheet travels up out of the bar beneath it, so the cascade runs
// bottom-first — the item nearest the bar, the end the motion started from,
// inks in first and the fill chases the sheet upward.
function menuStagger(i: number) {
  if (!menuOpen.value || reduceMotion()) return '0ms'
  return `${(phoneMenu.length - 1 - i) * MENU_STAGGER_MS}ms`
}

// Direction mirrors scroll direction: moving further down the page ticks
// upward (like an odometer rolling forward); moving back up reverses it.
const tickDirection = ref<'up' | 'down'>('up')
watch(currentId, (newId, oldId) => {
  const newIndex = sections.findIndex(s => s.id === newId)
  const oldIndex = sections.findIndex(s => s.id === oldId)
  tickDirection.value = newIndex >= oldIndex ? 'up' : 'down'
})

// Measured width of the incoming label, so the odometer window can *glide*
// between word lengths (a CSS width transition) instead of snapping the
// moment the label swaps. `w-max` on the measurer keeps it reporting the
// label's full width even while the window itself is still mid-transition.
const measureEl = ref<HTMLElement | null>(null)
const tickWidth = ref<number | null>(null)

function measureTick() {
  if (measureEl.value) tickWidth.value = measureEl.value.offsetWidth
}

watch(currentId, () => nextTick(measureTick))

// Section jumps ride a GSAP tween instead of native smooth scroll: the
// duration scales with distance (clamped both ends) on a symmetric ease, so
// a hop to the neighbouring section feels immediate while a full-page
// journey sweeps through the pinned scrub sections at a deliberate pace
// instead of the browser's. autoKill hands control straight back to the
// visitor's own wheel or touch the moment they use it.
function jumpTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  expanded.value = false
  menuOpen.value = false

  if (reduceMotion()) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' })
    return
  }

  // The stylesheet's scroll-behavior:smooth (kept for the footer's plain
  // anchor links) would fight the tween: the browser re-animates every
  // incremental position the tween sets, the real position never matches
  // the expected one, and autoKill reads that as the visitor scrolling —
  // killing the tween on its first tick. Park it on 'auto' for the ride.
  const htmlStyle = document.documentElement.style
  htmlStyle.scrollBehavior = 'auto'
  const restore = () => { htmlStyle.scrollBehavior = '' }

  // Honours scroll-margin-top the way a plain anchor link does, for targets
  // that start mid-section (FAQs) and would land under the fixed nav.
  const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  const targetY = window.scrollY + el.getBoundingClientRect().top - margin
  const duration = gsap.utils.clamp(0.7, 1.6, Math.abs(targetY - window.scrollY) / 2600)
  gsap.to(window, {
    scrollTo: { y: targetY, autoKill: true },
    duration,
    ease: 'power3.inOut',
    overwrite: 'auto',
    onComplete: restore,
    onInterrupt: restore,
  })
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}

let observer: IntersectionObserver | undefined

// Ids of the blocks currently crossing the pivot, held across callbacks: an
// observer only reports the entries whose state *changed* on that tick, so a
// block that entered the pivot several ticks ago is absent from later batches
// and can't be re-derived from them.
const crossing = new Set<string>()

onMounted(() => {
  gsap.registerPlugin(ScrollToPlugin)

  // First width measurement, then re-measure once webfonts land. The chip's
  // label is a nav label, so it stays on font-display — Fraunces is still the
  // face whose late arrival changes the rendered width here, not the body
  // sans. Also on resize:
  // the desktop pill is display:none under lg, where the measurer reports 0.
  measureTick()
  document.fonts?.ready.then(measureTick)
  window.addEventListener('resize', measureTick)
  window.addEventListener('keydown', onKeydown)

  const els = sectionAnchors
    .map(a => document.getElementById(a.id))
    .filter((el): el is HTMLElement => !!el)

  // Scrollspy pivot: a sliver of viewport at the vertical centre, so a block
  // becomes current as it crosses the middle of the screen rather than merely
  // for having some part of a (often very tall) section on screen. The sliver
  // is 1% rather than zero-height because a zero-area intersection is not
  // reliably reported as one.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) crossing.add(entry.target.id)
        else crossing.delete(entry.target.id)
      }

      // Furthest down the page wins — not whichever rect sits highest in the
      // viewport. The hero is sticky and stays pinned at top:0 for the whole
      // page, so it crosses the pivot the entire way down and its rect is
      // always the topmost one; picking by position pinned the label to Home
      // until a section had scrolled clean off the top of the screen. Page
      // order has no such ambiguity: where two blocks meet, both cross the
      // pivot for an instant and the one being scrolled *into* is the later.
      const active = sectionAnchors.reduce<string | null>(
        (found, a) => (crossing.has(a.id) ? a.navId : found),
        null,
      )
      if (active) currentId.value = active
    },
    { rootMargin: '-50% 0px -49% 0px', threshold: 0 },
  )
  els.forEach(el => observer!.observe(el))
})

onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('resize', measureTick)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.site-item {
  transition: grid-template-columns 0.42s cubic-bezier(0.16, 1, 0.3, 1);
}
.site-btn {
  transition:
    opacity 0.3s ease,
    color 0.3s ease,
    background-color 0.35s ease,
    border-color 0.3s ease;
}

/* Odometer window glides between label widths in step with the roll. */
.site-tick {
  transition: width 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The roll itself: outgoing label leaves at once, incoming follows a beat
   behind (60ms) so the two never overlap mid-window; both fade through the
   move so edges dissolve instead of clipping hard against the window. */
.tick-up-enter-active,
.tick-down-enter-active {
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) 60ms,
    opacity 0.3s ease 60ms;
}
.tick-up-leave-active,
.tick-down-leave-active {
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.25s ease;
}
/* Scrolling forward: new label rolls up into place, old one rolls up and out. */
.tick-up-enter-from {
  transform: translateY(110%);
  opacity: 0;
}
.tick-up-leave-to {
  transform: translateY(-110%);
  opacity: 0;
}
/* Scrolling back up the page: reversed, both roll downward. */
.tick-down-enter-from {
  transform: translateY(-110%);
  opacity: 0;
}
.tick-down-leave-to {
  transform: translateY(110%);
  opacity: 0;
}

/* Mobile menu: the sheet slides up out of the bar instead of unfolding in
   place. The two halves run on deliberately different clocks, and that gap is
   the whole effect — a window and a sheet moving in lockstep would just be
   the same animation drawn twice, which is exactly what a bare 0fr -> 1fr
   fold looks like.
   - `.menu-fold`'s row is the window. Opening, it runs shorter than the
     sheet's climb, so its top edge is always ahead of the sheet's: the sheet
     reads as a whole card with real rounded corners rising through open air,
     never as a shape being unmasked. Closing, that lead reverses into a lag —
     the row holds its size for a beat so it can't guillotine the sheet
     halfway down, and collapses only once the sheet is back behind the bar.
   - `.menu-sheet` starts one full height below its resting place, parked
     behind the bar and cut off by the window's bottom edge, then rides up and
     fades in. The tail of the ease is spent clearing the last few pixels off
     the bar into the resting gap, so the sheet lands rather than just
     stopping. */
.menu-fold {
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.28s cubic-bezier(0.16, 1, 0.3, 1) 0.12s;
}
.menu-fold.is-open {
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.menu-sheet {
  transform: translateY(100%);
  opacity: 0;
  transition:
    transform 0.38s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.18s ease;
}
.menu-fold.is-open .menu-sheet {
  transform: translateY(0);
  opacity: 1;
  transition:
    transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.22s ease;
}
.menu-item {
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.25s ease,
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s ease,
    color 0.3s ease;
}
.menu-fold.is-open .menu-item {
  opacity: 1;
  transform: none;
}

/* Two bars folding into a close cross. */
.menu-glyph::before,
.menu-glyph::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 1.5px;
  background: currentColor;
  transition:
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    top 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.menu-glyph::before {
  top: 1px;
}
.menu-glyph::after {
  top: 7px;
}
.menu-glyph.is-open::before {
  top: 4px;
  transform: rotate(45deg);
}
.menu-glyph.is-open::after {
  top: 4px;
  transform: rotate(-45deg);
}

@media (prefers-reduced-motion: reduce) {
  .site-item,
  .site-btn,
  .site-tick,
  .tick-up-enter-active,
  .tick-up-leave-active,
  .tick-down-enter-active,
  .tick-down-leave-active,
  /* !important outranks the open-state rules too, so the sheet and the fold
     both snap between their two states with no travel. */
  .menu-fold,
  .menu-sheet,
  .menu-item,
  .menu-glyph::before,
  .menu-glyph::after {
    transition: none !important;
  }
}
</style>
