<template>
  <!-- Centred editorial stack — badge, title, bio, then a full-bleed arced
       carousel and the booking CTA beneath it. The carousel sits still until
       it's dragged; each card is scaled and tilted by its distance from the
       viewport's centre line so the row reads as bending around a cylinder
       rather than sliding flat. -->
  <!-- Not pinned: the hero scrolls away normally and the Services section
       follows it in plain document flow. Services is the layer that pins, and
       the Meet panel is what slides over it. -->
  <!-- --card-w is capped by height as well as width: on the vw term alone the
       row grows tall enough on a short laptop (1440x800) to push the CTA
       below the fold, so the dvh term caps the card's own height and the
       whole stack keeps fitting. The floor is low enough that a phone still
       fits the centre pair plus the laterals either side — at a larger floor
       only the two tall cards fit and the arch has nothing to read against. -->
  <section
    id="home"
    ref="heroRoot"
    class="hero-root relative z-0 flex min-h-dvh flex-col items-center gap-4 overflow-hidden bg-background pt-[clamp(4rem,9dvh,6rem)] pb-28 lg:gap-5 lg:pb-8"
  >
    <div class="flex w-full shrink-0 flex-col items-center gap-3 px-6 text-center">
      <!-- The page's h1, carrying the search terms the page is built to rank
           for ("dentist", "Ystrad Mynach"), set as the accent pill. The slogan
           below keeps its size and swash but is a <p>: it's the brand line, not
           the page's subject. Text is primary, not white: accent sits at ~2:1
           against white and fails AA, where primary on accent is ~7.6:1. -->
      <h1 class="hero-rise m-0 shrink-0 rounded-lg bg-accent/70 px-4 py-1.5 font-display text-2xs font-semibold uppercase tracking-label text-primary">
        Dentist in {{ practice.location }}
      </h1>

      <!-- Set in Bodoni Moda at tracking-heading the whole line measures
           17.78em, so one line would need 1138px at the clamp's 4rem ceiling.
           No sane measure is that wide (the previous, shorter heading asked
           791px, which max-w-4xl's 896px covered), so this is a two-line
           heading by design and the width is derived from the bottom rather
           than the top: it has to hold the wider of the two lines, not the
           whole string.

           text-balance splits where the widest line is narrowest, which here
           is "Helping you feel" over "great about your smile": 7.54em and
           9.99em, so 640px at the ceiling. max-w-2xl (672px) is the first
           step clear of that, leaving 10.5em of measure at 4rem. A greedy
           break, which is what a browser without text-balance does, lands one
           word later on "Helping you feel great" over "about your smile",
           10.15em and 7.38em, and 672px holds that too with 22px spare.

           Width is what breaks it, not the font size. Past 12.97em (830px at
           the ceiling) the greedy break pulls "about" up and leaves "your
           smile" alone as a stub, which is exactly what the old max-w-4xl now
           does: 14em of measure at 4rem, and 16em at the 56px a 1440x800
           laptop resolves to, both well past that bound.

           whitespace-nowrap binds "your smile" and nothing wider. A binding
           is a hard constraint that text-balance cannot undo, so it wants to
           be the smallest one that does the job, and this is the shortest
           token that stops a break stranding "smile" and its swash on a line
           of their own. Binding "about your smile" instead reads better on a
           tablet but costs a one-word "great" line at 360px, in the balanced
           layout as well as the greedy one.

           Below 368px neither pair fits: the clamp floors at 2rem, where the
           9.99em line wants 320px against a 360px phone's 312px of column, so
           it takes a third line ("Helping you" over "feel great" over "about
           your smile"). It degrades in the right direction, the bound token
           riding the last line with its swash under it. The one place the
           heading does sit whole is a 617-755px viewport (and a window
           shorter than ~540px, where the 7dvh term holds the type down),
           because the 5vw term leaves the widest measure the clamp ever
           offers, ~18.7em. Nothing narrow enough to wrap it there could still
           hold 9.99em at the 4rem ceiling, so that band is left alone. -->
      <p
        class="hero-title hero-rise m-0 max-w-2xl shrink-0 text-balance font-serif text-[clamp(2rem,min(5vw,7dvh),4rem)] font-normal leading-heading tracking-heading text-foreground"
      >
        <!-- No whitespace between "smile" and the <svg>: an inline-block
             absorbs a text node between its children into its own width, and
             the h1's accessible name would gain the same stray space. The
             markup therefore breaks between attributes, never between tags.

             The stroke is the ∪ the carousel below already draws — the tall
             centrals are top-anchored, so the row's bottom edge dips lowest
             in the middle — bowed the same way, so the two read as the same
             gesture at two scales.

             One cubic, not two. The earlier pair met tangent-continuous but
             not curvature-continuous: curvature stepped 52% across the join
             at 60% of the way along, which on a stroke this thick reads as a
             flat spot rather than as a curve. A single segment can't have a
             join to give itself away, and these controls hold curvature to a
             1.02x spread end to end — near-circular, so the eye finds nothing
             to catch on. The belly sits centred as a consequence: even
             curvature and an off-centre belly are mutually exclusive, and
             smoothness won. What asymmetry is left is in the ends — 4.6 on
             the left against 2.8 on the right, and controls that aren't
             mirrored — so it still lifts unevenly like a drawn mark. -->
        Helping you feel great about <span class="whitespace-nowrap">your <span class="hero-smile italic">smile<svg
          class="hero-swash"
          viewBox="0 0 120 18"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        ><path
          class="hero-swash-line"
          pathLength="1"
          d="M2 4.6C38.5 19 80.5 19 118 2.8"
        /></svg></span></span>
      </p>

      <p class="hero-rise m-0 max-w-xl shrink-0 font-sans text-base font-normal leading-relaxed text-foreground/80 lg:text-lg">
        NHS and private dental care by Dr Deesha at {{ practice.name }} in
        {{ practice.location }}: general and cosmetic dentistry, delivered
        calmly, carefully, and at your pace.
      </p>
    </div>

    <!-- Full-bleed: sits outside the padded column above so the row runs off
         both edges of the screen, as the arc needs it to. -->
    <!-- flex-1 so this band takes whatever height the stack has left over,
         with items-center putting the row in the middle of it: the carousel
         then sits centred between the bio above and the CTA below, rather
         than hugging the bio with the slack pooling underneath.

         Vertical padding is symmetric: overflow-hidden clips both axes (CSS
         won't let one be hidden and the other visible), so this absorbs the
         few percent that cards past the screen edge project beyond their
         layout box. Equal top and bottom, or the padding itself would offset
         the centring the flex-1 band is doing. -->
    <div
      ref="viewport"
      class="hero-rise flex w-full flex-1 items-center overflow-hidden py-[calc(var(--card-w)*0.045)] cursor-grab active:cursor-grabbing"
    >
      <div ref="track" class="flex w-max items-start gap-[9px] will-change-transform lg:gap-3" :style="{ marginBottom: `${-deadSpace}px` }">
        <!-- One photograph per card, chosen by its slot in PATTERN — each
             slot owns one photograph. Because the assignment is fixed rather
             than recomputed against the screen, no card ever swaps image and
             a single <img> each is enough.

             Plain <img>, not <NuxtImg>: no image provider is configured, so
             @nuxt/image emitted every srcset candidate pointing at the same
             original file ("...webp 399w, ...webp 798w"). The markup looked
             responsive and the phone still downloaded a 1200px master for a
             ~280px slot. The widths below are real pre-generated files, so
             the candidates now differ. -->
        <div
          v-for="i in cardCount"
          :key="i"
          ref="cardEls"
          class="hero-card relative shrink-0 overflow-hidden rounded-2xl select-none"
          draggable="false"
          :style="{
            width: 'var(--card-w)',
            aspectRatio: String(slotAspect[(i - 1) % SLOTS_PER_COPY]),
            backgroundColor: usePrimaryTint(50),
          }"
        >
          <img
            :src="`${PATTERN[(i - 1) % SLOTS_PER_COPY]!.src}-800.webp`"
            :srcset="srcsetFor(PATTERN[(i - 1) % SLOTS_PER_COPY]!.src)"
            :sizes="CARD_SIZES"
            :alt="i <= SLOTS_PER_COPY ? PATTERN[(i - 1) % SLOTS_PER_COPY]!.alt : ''"
            draggable="false"
            :loading="isEager(i) ? 'eager' : 'lazy'"
            :fetchpriority="isPriority(i) ? 'high' : undefined"
            class="pointer-events-none absolute inset-0 h-full w-full object-cover"
          >
        </div>
      </div>
    </div>

    <!-- Keeps the site's CTA convention — solid primary resolving to accent on
         hover, same as every other booking prompt on the page. Desktop only:
         the mobile layout already docks a Book Now button at the bottom edge,
         so a second one here is the same ask twice on a small screen. -->
    <a
      :href="practice.bookingHref"
      class="hero-rise hidden shrink-0 rounded-lg bg-primary px-8 py-3.5 lg:inline-block font-display text-sm font-semibold uppercase tracking-label text-white outline-none transition-colors duration-250 ease-out hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      Book an appointment
    </a>
  </section>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { practice } from '../data/contact'

// The smile arch, as a fixed repeating pattern of six card slots, each with
// its own photograph. From the centre outward the heights run tall, short,
// normal — the tall centrals flanked by a dipped pair, with the outermost
// pair back at an in-between height. `k` is the card's
// rendered height as a multiple of its width. The two centrals are the pair
// the eye lands on before it reads outward, so they carry the photographs
// that do the most work — and the practice's other moments fill the arch
// around them. Which of the two sits left and which right is not
// interchangeable: buildMarquee's mobile anchor parks on the *left* central
// (MOBILE_ANCHOR_SLOT), so that slot is the single card a phone shows holding
// the frame, while desktop centres the seam between the two.
//
// Fixed to the cards rather than recomputed against the screen each frame, so
// the arch travels with the row when it's dragged instead of the cards
// changing shape underneath it. That's also why the pattern has to *repeat*:
// the loop wraps every SLOTS_PER_COPY cards, and a one-off arch would jump
// at the seam. Repeating it means the wrap stays invisible and dragging
// simply reveals the next set of teeth. Six slots, six distinct photographs,
// ordered so no two neighbours share an image — including across the wrap,
// where the last slot sits beside the first. Alts live here too, described
// once per photograph on the first copy; later copies repeat as decoration.
const PATTERN = [
  { k: 1.08, src: '/images/hero/smart-smiles-ystrad-mynach-treatment-in-progress', alt: 'Dr Deesha in loupes and mask, treating a patient at Smart Smiles dental practice in Ystrad Mynach' }, // outermost — normal
  { k: 0.95, src: '/images/hero/smart-smiles-ystrad-mynach-deesha-with-patient', alt: 'Dr Deesha with a smiling patient in the treatment chair at Smart Smiles' }, // next to centre — shortest
  { k: 1.34, src: '/images/hero/smart-smiles-ystrad-mynach-treatment-room', alt: 'The dental treatment room mid-appointment, Dr Deesha and a dental nurse at work' }, // central — tall
  { k: 1.34, src: '/images/hero/smart-smiles-ystrad-mynach-whitening-collection', alt: 'A patient at Dr Deesha\'s surgery door collecting a teeth whitening kit' }, // central — tall
  { k: 0.95, src: '/images/hero/smart-smiles-ystrad-mynach-patient-thumbs-up', alt: 'A patient giving a thumbs up from the chair, Dr Deesha beside him' }, // next to centre — shortest
  { k: 1.08, src: '/images/hero/smart-smiles-ystrad-mynach-smiling-patient', alt: 'Dr Deesha and a patient grinning side by side in the surgery' }, // outermost — normal
]
const SLOTS_PER_COPY = PATTERN.length

// The slot a phone parks on — the card left holding the frame once
// buildMarquee runs, with its neighbours peeking in either side. It's the
// left of the two tall centrals, so the seam desktop centres on sits just to
// its right and the pair stays the pair on both layouts.
const MOBILE_ANCHOR_SLOT = 2

// Real widths per photograph, pre-generated (see hero-originals/). The card
// is ~280-300 CSS px on a phone and ~260-370 on desktop; the 600w rung is
// what a mid-range phone at DPR 1.75 actually needs, which is the common
// case and the one that was previously served a 1200-2400px master.
const WIDTHS = [400, 600, 800]
const srcsetFor = (base: string) =>
  WIDTHS.map(w => `${base}-${w}.webp ${w}w`).join(', ')

// Matches --card-w below: min(72vw, 46dvh) on mobile, and a clamp that lands
// around 26vw on desktop. Without this the browser assumes 100vw and picks
// the 800w candidate on every phone.
const CARD_SIZES = '(min-width: 1024px) 26vw, 72vw'

// First-copy cards whose photograph can be the LCP element, marked
// fetchpriority=high so the browser fetches them ahead of the rest of the
// eager set instead of at default image priority. Card 1 (slot 0) is what a
// phone shows at first paint before the row is re-parked; cards 3 and 4 are
// the tall centrals — the largest cards on desktop, and card 3 (slot 2) is
// also the card mobile anchors on once buildMarquee runs. Every later copy
// repeats these same six URLs, so boosting the first copy covers them all.
const LCP_CARDS = new Set([1, 3, 4])

// buildMarquee parks the row START_COPIES in, so on mobile the card actually
// holding the frame at first paint is this one — not card 1. It sits outside
// the first copy, so the old "first copy is eager, everything else is lazy"
// rule made the mobile LCP image lazy-loaded and undiscoverable until the
// marquee had built and the browser had run an intersection check. That is
// what PageSpeed flagged as LCP request discovery.
const START_COPIES = 2
const MOBILE_ANCHOR_CARD = START_COPIES * SLOTS_PER_COPY + MOBILE_ANCHOR_SLOT + 1

const isEager = (i: number) => i <= SLOTS_PER_COPY || i === MOBILE_ANCHOR_CARD
const isPriority = (i: number) => LCP_CARDS.has(i) || i === MOBILE_ANCHOR_CARD

// Slot 2|3 is the seam the arch is centred on, so a slot's distance from the
// centre line, in card widths, is its offset from 2.5.
const SLOT_U = PATTERN.map((_, i) => Math.abs(i - (SLOTS_PER_COPY - 1) / 2))
// Cards laid end to end. Every card is now identical in content (both
// photographs, one revealed), so the repeating unit is a single card and the
// loop wraps every card width. Position starts a couple of units in and
// wraps as it's dragged, so the window it can sweep always has content past
// both screen edges. Left at a fixed count this breaks on wide screens,
// where the card width clamp stops a unit from growing with the viewport.
const MIN_COPIES = 3
const copies = ref(MIN_COPIES)
const cardCount = computed(() => copies.value * SLOTS_PER_COPY)

// width / height per slot. The ring shrinks centre cards to ~82% and leaves
// the outer ones near 100%, which cancelled the arch out when the ratios were
// applied raw — the outer cards came out tallest on screen despite the centre
// being tallest in layout. Each slot is therefore divided by the scale a card
// resting in that slot will be drawn at. Derived from the slot, never from a
// card's live position, so every card sharing a slot is identical and the
// wrap stays seamless. Recomputed on resize, since the scale depends on how
// many cards fit across the viewport.
const slotAspect = ref<number[]>(PATTERN.map(p => 1 / p.k))

// Layout height the tallest card claims but never fills. Cards project from
// a top anchor and the ring shrinks them, so a card's drawn height is its
// layout height times that scale — the difference is dead space hanging off
// the bottom of the row's box. Carried as a negative margin on the track so
// the box matches what's actually drawn, which is what lets the band centre
// the row on what the eye sees rather than on empty layout.
const deadSpace = ref(0)

// Mobile runs one dominant card, so the arch's height variation has nothing
// to play against — every slot takes this one ratio instead, and the row
// centres on a card rather than on the seam between the two centrals.
const MOBILE_K = 1.25
const isDesktop = useIsDesktop()
const slotK = (i: number) => (isDesktop.value ? PATTERN[i]!.k : MOBILE_K)

// Ring model — the viewer faces a ring of cards from outside it, the way you
// face a smile. A card's layout position maps linearly to a viewing angle ψ
// (±EDGE_ANGLE at the screen edges), and the rest is the geometry of a convex
// arc bowing toward the viewer:
//
//   depth — nearest at the centre and receding toward the edges, so the
//     middle of the row is the part closest to you. This is the whole
//     inversion: an inside-the-ring view does the opposite, hollowing the
//     centre away and bringing the edges forward.
//   yaw — each card turns to face the viewer, hinging outward from the
//     centre card. Opposite sign to the concave version, where they faced
//     inward toward the ring's axis.
//
// Position is not projected at all: cards are laid out on screen by a
// cumulative chain that gives every pair of neighbours exactly the layout
// gap, whatever size their poses draw them at — so the gaps hold constant
// while the row moves. The curve lives entirely in depth, yaw and the
// arch heights. Past ±ARC_LIMIT a card holds its edge pose.
const PERSPECTIVE = 1200
const EDGE_ANGLE = (50 * Math.PI) / 180
const DEPTH_STRENGTH = 0.2
const YAW_RATIO = 0.5

// The ring's own scaling at a viewing angle, damped. cos(ψ) peaks at the
// centre and falls toward the edges, so the centre card is drawn at full
// size and the row recedes outward from it.
function ringScale(psi: number) {
  return 1 - DEPTH_STRENGTH * (1 - Math.cos(psi))
}
const ARC_LIMIT = 1.1


// The LCP candidate, declared in the head so it is discoverable in the initial
// HTML rather than only after the marquee has built and positioned the row.
// This one photograph covers both breakpoints: it is the slot mobile parks on
// and one of the two tall centrals on desktop.
const LCP_IMAGE = PATTERN[MOBILE_ANCHOR_SLOT]!.src
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: `${LCP_IMAGE}-800.webp`,
      imagesrcset: srcsetFor(LCP_IMAGE),
      imagesizes: CARD_SIZES,
      fetchpriority: 'high',
    },
  ],
})

const heroRoot = ref<HTMLElement | null>(null)
const viewport = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const cardEls = ref<HTMLElement[]>([])

let ctx: gsap.Context | undefined
let motionQuery: MediaQueryList | undefined
let observer: Observer | undefined

// The row's single source of truth. A repeating tween can't absorb a drag
// (the drag and the tween would fight over the same x), so position is
// advanced by hand each frame instead: drift, drag delta and release inertia
// all just add into `pos`, and it wraps by one copy width to loop.
let pos = 0
let velocity = 0
let dragging = false
let copySpan = 0
let posMax = 0

// Per-second decay applied to release inertia — 0.06 leaves ~6% of the throw
// speed after a second, a firm glide rather than a long coast.
const FRICTION = 0.06
const MAX_THROW = 4000

// Measured once per layout rather than per frame: applyArc derives every card's
// position arithmetically from these, so the ticker never reads back from the
// DOM and never forces a layout.
let step = 0
let cardW = 0
let gapW = 0
let viewW = 0

function measure() {
  const first = cardEls.value[0]
  if (!first || !track.value || !viewport.value) return false
  cardW = first.offsetWidth
  gapW = Number.parseFloat(getComputedStyle(track.value).columnGap) || 0
  step = cardW + gapW
  viewW = viewport.value.clientWidth
  return step > 0 && viewW > 0
}

function wrapPos() {
  if (copySpan <= 0) return
  while (pos > posMax) pos -= copySpan
  while (pos <= posMax - copySpan) pos += copySpan
}

// Inertia and drag resolve here, once per frame. There is no ambient drift —
// the row holds still until it's dragged, then a release glides out on its
// throw velocity and settles.
function tick(_time: number, deltaMs: number) {
  if (!track.value || step === 0) return
  // Cap dt so a backgrounded tab doesn't resume with one enormous jump.
  const dt = Math.min(deltaMs, 50) / 1000

  if (!dragging) {
    // At rest: nothing to advance, nothing to redraw.
    if (Math.abs(velocity) <= 2) {
      velocity = 0
      return
    }
    pos += velocity * dt
    velocity *= FRICTION ** dt
  }

  wrapPos()
  gsap.set(track.value, { x: pos })
  applyArc()
}

function applyArc() {
  if (!track.value || step === 0) return
  const x = pos
  const half = viewW / 2
  const els = cardEls.value
  const n = els.length

  // Mobile is a plain filmstrip: one card holding the frame with its
  // neighbours peeking in. The ring's yaw and depth read as distortion
  // rather than curvature at this size.
  if (!isDesktop.value) {
    for (let i = 0; i < n; i++) {
      els[i]!.style.translate = '0px'
      els[i]!.style.transform = 'none'
    }
    return
  }

  // Pass 1 — pose per card, and the half-width it will actually be drawn at
  // (depth shrinks it by the ring scale, yaw by roughly cos). All arithmetic
  // from layout position; the ticker never reads the DOM back.
  const scales = new Array<number>(n)
  const yaws = new Array<number>(n)
  const depths = new Array<number>(n)
  const halfWs = new Array<number>(n)
  for (let i = 0; i < n; i++) {
    const centre = x + i * step + cardW / 2
    const t = gsap.utils.clamp(-ARC_LIMIT, ARC_LIMIT, (centre - half) / half)
    const psi = t * EDGE_ANGLE
    scales[i] = ringScale(psi)
    depths[i] = PERSPECTIVE * (1 / scales[i]! - 1)
    yaws[i] = (t * EDGE_ANGLE * YAW_RATIO * 180) / Math.PI
    halfWs[i] = (cardW / 2) * scales[i]! * Math.cos(psi * YAW_RATIO)
  }

  // Pass 2 — visual centres laid out cumulatively, so every on-screen gap is
  // exactly the layout gap whatever each card is drawn at. This is what
  // keeps the gaps constant while the row moves: the chain re-derives
  // positions from the drawn widths every frame, so a card growing as it
  // approaches the centre pushes its neighbours out rather than eating the
  // gap.
  const vis = new Array<number>(n)
  vis[0] = 0
  for (let i = 1; i < n; i++) vis[i] = vis[i - 1]! + halfWs[i - 1]! + gapW + halfWs[i]!

  // Pass 3 — anchor. The chain fixes spacing but not position; pin it where
  // it can't jitter — the fractional card index at the viewport's centre
  // line maps to the centre line. When the loop wraps by one copy the
  // pattern shifts by SLOTS_PER_COPY indices and this anchor lands
  // identically, keeping the wrap invisible.
  const f = gsap.utils.clamp(0, n - 1.001, (half - x - cardW / 2) / step)
  const k = Math.floor(f)
  const visAtF = vis[k]! + (f - k) * (vis[k + 1]! - vis[k]!)
  const offset = half - visAtF

  for (let i = 0; i < n; i++) {
    // Screen-space placement rides the CSS `translate` property, which
    // composes *outside* `transform`; inside it (as a translateX) the shift
    // would project through the perspective and squash yawed cards.
    els[i]!.style.translate = `${vis[i]! + offset - (x + i * step + cardW / 2)}px`
    els[i]!.style.transform = `perspective(${PERSPECTIVE}px) translateZ(${-depths[i]!}px) rotateY(${yaws[i]!}deg)`
  }
}

// Resize fires in bursts, and this function yields at nextTick — without a
// token the build that started first can resume after a later one has already
// installed its tween, leaving two running at once.
let buildId = 0

async function buildMarquee() {
  const id = ++buildId
  if (!measure()) return

  const copyW = step * SLOTS_PER_COPY
  const half = viewW / 2

  // The chain can pull the row's flanks inward by the width the shrinking
  // edge cards give up — a few tens of pixels a side — and the two-copy
  // lead-in is twelve cards, orders of magnitude more than that. Plain copy
  // margins cover the bleed on both sides.
  const need = Math.max(
    MIN_COPIES,
    START_COPIES + 1 + Math.ceil(viewW / copyW),
  )
  if (need !== copies.value) {
    copies.value = need
    await nextTick()
    if (id !== buildId || !measure()) return
  }

  // Park START_COPIES in, and let pos roam one copy width either side of that
  // before wrapping — the content repeats every copyW, so the wrap is
  // pixel-identical and invisible in both directions.
  //
  // The start is nudged so the *seam between two cards* lands on the centre
  // line, which is what puts a symmetric pair either side of it rather than
  // one card dead centre and the arch sitting off-axis. Alignment survives
  // wrapping: the row repeats every copyW, so shifting by a whole copy only
  // relabels which card is which.
  // Each slot's aspect, corrected for the scale a card resting there is drawn
  // at — without this the ring's foreshortening cancels the arch out, and the
  // outer cards come out tallest on screen despite the centre being tallest
  // in layout. Derived from the slot, never from a card's live position, so
  // every card sharing a slot is identical and the wrap stays seamless.
  slotAspect.value = PATTERN.map((_, i) => {
    if (!isDesktop.value) return 1 / slotK(i)
    const t = gsap.utils.clamp(-ARC_LIMIT, ARC_LIMIT, (SLOT_U[i]! * step) / half)
    return ringScale(t * EDGE_ANGLE) / slotK(i)
  })

  // Tallest layout box vs tallest drawn card, from the same slot maths above.
  const layoutH = PATTERN.map((_, i) => cardW / slotAspect.value[i]!)
  const drawnH = PATTERN.map((_, i) => layoutH[i]! * (slotAspect.value[i]! * slotK(i)))
  deadSpace.value = isDesktop.value
    ? Math.max(0, Math.max(...layoutH) - Math.max(...drawnH))
    : 0

  copySpan = copyW
  // Land the seam between the two centrals on the centre line, so the arch
  // sits symmetrically about it rather than one card dead centre.
  const base = -START_COPIES * copyW
  // Desktop lands the seam between the two centrals on the centre line, so
  // the arch sits symmetrically about it. Mobile lands a card's own centre
  // there instead — with one card holding the frame, a seam would split the
  // view between two half-cards.
  const anchor = isDesktop.value ? (SLOTS_PER_COPY - 1) / 2 : MOBILE_ANCHOR_SLOT
  const aligned = half - cardW / 2 - anchor * step
  posMax = aligned - Math.round((aligned - base) / copyW) * copyW
  pos = posMax
  velocity = 0
  gsap.set(track.value, { x: pos })
  applyArc()
}

function prefersReducedMotion() {
  return !!motionQuery?.matches
}

function onResize() {
  buildMarquee()
}

// First-load entrance: the stack rises in source order. Reduced-motion
// visitors never enter here — the anti-FOUC rule below only hides these
// elements under no-preference, so for them everything is up at first paint.
function playIntro() {
  const el = heroRoot.value
  if (!el || prefersReducedMotion()) return

  ctx = gsap.context(() => {
    gsap.fromTo(
      '.hero-rise',
      { autoAlpha: 0, y: 26 },
      { autoAlpha: 1, y: 0, duration: 1.05, ease: 'expo.out', stagger: 0.09 },
    )

    // The swash is the last beat, drawn on only once the heading it marks has
    // arrived — emphasis has to land on something already read, or it is just
    // one more element flying in. The h1 is the second .hero-rise element so
    // it starts at 0.09s, and expo.out spends ~95% of its travel in the first
    // third of the tween: the heading is visually at rest around 0.5s, well
    // inside this delay. 0.75s still overlaps the CTA (last off the line, at
    // 0.36s), so the entrance runs on into the stroke rather than stopping
    // and starting again.
    //
    // The ease is in-out rather than out: a brush stroke loads, travels, lifts.
    // dasharray is set here as well as in the stylesheet, not instead of it.
    // The stylesheet's copy is what hides the stroke before this tween's
    // first frame; this one makes the tween self-sufficient, so a scoped
    // style that fails to reach the path can only cost the pre-roll, never
    // the animation itself.
    //
    // autoRound: false is what makes this a draw rather than a switch, and it
    // is not optional here. GSAP takes a tween's unit from the start value,
    // and getComputedStyle reports stroke-dashoffset in px; for any
    // non-transform property that lands in px, CSSPlugin rounds every frame
    // to a whole number unless told otherwise. pathLength="1" puts the whole
    // animation between 1 and 0, so rounding left exactly two reachable
    // values: the swash sat hidden for 1.15s — the 0.75s delay plus half of a
    // symmetric ease — and then arrived whole in one frame. That is why this
    // read as "the swash doesn't animate" while the .hero-rise tween beside
    // it was fine: y is transform-related and opacity carries no px unit, so
    // neither of them is ever rounded.
    gsap.fromTo(
      '.hero-swash-line',
      { strokeDasharray: 1, strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power1.inOut',
        delay: 0.75,
        autoRound: false,
      },
    )
  }, el)
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onResize)
  window.addEventListener('resize', onResize)
  watch(isDesktop, () => buildMarquee())

  buildMarquee()
  gsap.ticker.add(tick)
  playIntro()

  // Drag, on pointer and touch alike. Vertical gestures are left alone
  // (lockAxis + tolerance) so a thumb swiping down the page still scrolls
  // instead of snagging on the row.
  gsap.registerPlugin(Observer)
  observer = Observer.create({
    target: viewport.value,
    type: 'touch,pointer',
    dragMinimum: 3,
    tolerance: 10,
    lockAxis: true,
    onPress: () => {
      dragging = true
      velocity = 0
    },
    onDrag: (self) => {
      if (self.isDragging) pos += self.deltaX
    },
    onDragEnd: (self) => {
      dragging = false
      velocity = gsap.utils.clamp(-MAX_THROW, MAX_THROW, self.velocityX || 0)
    },
    onRelease: () => {
      dragging = false
    },
  })

  // Card widths are in vw, but the webfont landing can still reflow the column
  // above and shift the row; re-measure once it has.
  document.fonts?.ready.then(buildMarquee)
})

onUnmounted(() => {
  gsap.ticker.remove(tick)
  observer?.kill()
  ctx?.revert()
  motionQuery?.removeEventListener('change', onResize)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
/* The native HTML5 image drag fires on pointerdown and swallows the gesture
   before Observer's drag ever starts — the row simply wouldn't move. */
.hero-card img {
  -webkit-user-drag: none;
  user-select: none;
}

/* How far the swash reaches below the h1's own box. It is the svg's height
   and the h1's bottom margin at once, which is the whole point of naming it:
   the swash is out of flow, so without a matching margin it would hang into
   the column's gap-3 and swallow it whole — the drop is 15.7px on a 1440x800
   laptop, where the heading resolves to 56px, against a 12px gap. Reserving
   the drop
   puts the flex gap back where it was designed to sit, measured from the
   bottom of the mark rather than the bottom of the type, and because it is
   in em it tracks the heading's clamp with no breakpoints of its own.

   Declared here and inherited down to the svg, where the same em resolves
   against the same inherited font-size, so the two can never drift apart. */
.hero-title {
  --hero-swash-drop: 0.28em;

  /* Owns its margins outright rather than carrying Tailwind's m-0, which
     would otherwise be competing with this rule for margin-bottom. */
  margin: 0 0 var(--hero-swash-drop);
}

/* The emphasised word in the h1. Set apart by a hand-drawn amber swash
   rather than amber ink: as a text colour the token is unusable here —
   #F5A623 measures 2.03:1 against the white hero, well under AA's 3:1 for
   large text, and muddying it toward the foreground until it passes costs
   the amber its own identity. As decoration the stroke carries no contrast
   obligation at all, so the token ships exactly as the pill above the
   heading already uses it, and the word keeps the h1's own 17.7:1 ink.

   inline-block purely to give the absolutely positioned swash a box to pin
   to. It costs nothing typographically: an inline-block aligns on its last
   line's baseline, so the word still sits on the heading's baseline, and the
   whitespace-nowrap parent keeps "your smile" unbreakable either way. */
.hero-smile {
  position: relative;
  display: inline-block;
}

/* Sized off the word rather than given a fixed width, so it spans however
   wide "smile" renders — at any step of the clamp, in any browser's Bodoni
   fallback. The extra 0.18em lets it overrun the glyphs a touch at each end:
   a stroke stopping dead on the word's edges reads as a measured rule, which
   is the thing we just took out.

   The width has to be stated. An <svg> with a viewBox is a replaced element
   with an intrinsic aspect ratio, and for an absolutely positioned replaced
   box `width: auto` takes the intrinsic width and drops `right` as
   over-constrained — pinning both insets silently gave a swash sized 120:18
   off its height instead, 104px under a 125px word at the 56px heading a
   1440x800 laptop resolves to.

   preserveAspectRatio="none" is deliberate. It decouples the two axes, so
   the apparent thickness of a near-horizontal stroke is governed by the Y
   scale alone, and an em height therefore thickens the stroke with the
   heading for free: 3.4 user units of an 18-unit viewBox is 0.053em, so
   1.7px at the clamp's 2rem floor and 3.4px at its 4rem ceiling — near
   enough the rule it replaces. The distortion that normally rules this out
   never bites here. "smile" measures 2.23em, so the box is 2.41em over 120
   units against 0.28em over 18: the X scale runs 1.29x the Y scale at every
   step of the clamp, and the path never climbs past ~32 degrees, so the ends
   come out ~6% thicker than the belly rather than visibly swollen. */
.hero-swash {
  position: absolute;
  top: 100%;
  left: -0.09em;
  width: calc(100% + 0.18em);
  height: var(--hero-swash-drop);
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 3.4;
  /* Round caps do most of the work of reading as drawn rather than plotted —
     they land as the lift at either end of a brush stroke. */
  stroke-linecap: round;
}

/* Mobile shows one card holding most of the frame with its neighbours
   peeking in either side — the arch needs six cards across to read, and a
   phone can only fit two at a legible size. Desktop keeps the dvh-capped
   clamp so the row can't outgrow a short laptop. */
.hero-root {
  --card-w: min(72vw, 46dvh);
}

@media (min-width: 1024px) {
  .hero-root {
    --card-w: clamp(9.5rem, min(26vw, 33dvh), 40rem);
  }
}

.hero-card {
  /* Placeholder only — applyArc sets the real value on the first frame. It's
     updated continuously rather than transitioned: the profile is a smooth
     function of position, so the value already animates itself and a
     transition on top would just lag it. Nothing recomputes while the row is
     at rest (tick returns early), so this costs nothing until a drag. */
  aspect-ratio: 1 / 1;

  /* Set once here rather than per-frame in applyArc — the transform string
     it writes carries no origin. Top-anchored: the perspective projects a
     card about its origin, so with a centre origin the deep middle cards
     shrank equally up and down and their rendered top edges sagged below the
     outer cards' despite items-start aligning the layout boxes. Anchoring at
     the top makes every card project downward only, and the row's top edge
     holds as one line. x stays 50% so yaw and the seam-centring math are
     untouched. */
  transform-origin: 50% 0;
  will-change: transform;
}

/* Entrance start state — only where we'll animate. Reduced-motion visitors get
   the full stack at first paint, no JS required. */
@media (prefers-reduced-motion: no-preference) {
  .hero-rise {
    opacity: 0;
  }

  /* The swash's half of the same contract. pathLength="1" renormalises the
     path to a single unit, so one dash of length 1 covers all of it and an
     offset of 1 pushes it entirely off the end — no getTotalLength() call,
     and no dependence on the d attribute's real arc length. playIntro draws
     it on by pulling the offset back to 0. Reduced-motion visitors never
     match this block and get the finished swash at first paint, which is
     exactly the state playIntro leaves alone when it returns early. */
  .hero-swash-line {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
  }
}
</style>
