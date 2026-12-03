<script setup lang="ts">
import { watch } from 'vue';
import { Maximize2 } from 'lucide-vue-next';
import { open, register } from '../lightbox';

const props = withDefaults(defineProps<{ src: string; alt: string; caption?: string; eager?: boolean; width?: number; height?: number }>(), {
  width: 2560,
  height: 1600,
});
// `watch` (not watchEffect): register() reads the list it writes, which would loop forever.
watch(
  () => [props.src, props.alt] as const,
  ([src, alt]) => register({ src, alt }),
  { immediate: true },
);
</script>

<template>
  <figure class="overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/50 sm:rounded-2xl">
    <div class="flex items-center gap-1.5 border-b border-line bg-panel-2 px-3 py-2 sm:px-4 sm:py-2.5">
      <span class="size-2.5 rounded-full bg-[#ff5f57]/80" />
      <span class="size-2.5 rounded-full bg-[#febc2e]/80" />
      <span class="size-2.5 rounded-full bg-[#28c840]/80" />
      <span v-if="caption" class="ml-2 truncate text-xs text-muted sm:ml-3">{{ caption }}</span>
    </div>
    <button type="button" class="group relative block w-full cursor-zoom-in" :aria-label="alt" @click="open(src)">
      <img :src="src" :alt="alt" :width="width" :height="height" :loading="eager ? 'eager' : 'lazy'" decoding="async" class="block h-auto w-full" />
      <span class="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-lg bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 class="size-4" />
      </span>
    </button>
  </figure>
</template>
