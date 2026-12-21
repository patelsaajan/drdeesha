<template>
  <!-- The page's booking prompt, shared by the Services section and the end of
       About so the two can't drift apart. Same convention as the hero's CTA:
       solid primary resolving to accent on hover. Desktop only, because the
       mobile layout already docks a Book Now button at the bottom edge and a
       second one here would be the same ask twice on a small screen. -->
  <div class="hidden flex-col gap-4 lg:flex" :class="align === 'center' ? 'items-center text-center' : 'items-start'">
    <a
      :href="practice.bookingHref"
      class="inline-flex w-fit items-center rounded-lg bg-primary px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-label text-white outline-none transition-colors duration-250 ease-out hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      Book an appointment
    </a>
    <p class="m-0 font-display text-2xs font-semibold uppercase tracking-label text-foreground/50">
      {{ practice.name }}<span class="mx-1.5 text-accent">·</span>{{ practice.location }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { practice } from '../data/contact'

withDefaults(defineProps<{ align?: 'start' | 'center' }>(), { align: 'center' })
</script>
