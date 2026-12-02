<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue';
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next';
import { close, current, shots, step } from '../lightbox';

const shot = computed(() => (current.value === null ? null : shots.value[current.value]));

function onKey(e: KeyboardEvent) {
  if (current.value === null) return;
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
}

// The page behind does not scroll while a screenshot is open.
watch(current, (v) => (document.documentElement.style.overflow = v === null ? '' : 'hidden'));
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
    <div v-if="shot" class="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-sm" role="dialog" aria-modal="true" :aria-label="shot.alt" @click.self="close">
      <div class="flex items-center gap-3 px-4 py-3 text-sm text-[#dcd9d2]">
        <span class="truncate">{{ shot.alt }}</span>
        <span class="shrink-0 text-muted tabular-nums">{{ (current ?? 0) + 1 }} / {{ shots.length }}</span>
        <button type="button" class="ml-auto rounded-lg p-2 hover:bg-white/10" aria-label="Close" @click="close">
          <X class="size-5" />
        </button>
      </div>
      <div class="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-16" @click.self="close">
        <img :key="shot.src" :src="shot.src" :alt="shot.alt" class="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
        <template v-if="shots.length > 1">
          <button type="button" class="absolute left-2 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 sm:left-4" aria-label="Previous" @click="step(-1)">
            <ChevronLeft class="size-6" />
          </button>
          <button type="button" class="absolute right-2 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 sm:right-4" aria-label="Next" @click="step(1)">
            <ChevronRight class="size-6" />
          </button>
        </template>
      </div>
    </div>
  </Transition>
</template>
