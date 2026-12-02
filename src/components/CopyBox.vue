<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { Check, Copy } from 'lucide-vue-next';
import { t } from '../i18n';

const props = defineProps<{ text: string; label?: string; prompt?: string; block?: boolean }>();
const done = ref(false);
const scroller = ref<HTMLElement | null>(null);
/** More text hidden to the right: show a fade instead of a scrollbar. */
const more = ref(false);

function measure() {
  const el = scroller.value;
  if (el) more.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
}

let ro: ResizeObserver | undefined;
onMounted(() => {
  measure();
  if (scroller.value && 'ResizeObserver' in window) {
    ro = new ResizeObserver(measure);
    ro.observe(scroller.value);
  }
});
onBeforeUnmount(() => ro?.disconnect());

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text);
    done.value = true;
    setTimeout(() => (done.value = false), 1600);
  } catch {
    // clipboard blocked: the text can still be selected by hand
  }
}
</script>

<template>
  <div class="rounded-xl border border-line bg-panel text-left">
    <div v-if="label" class="border-b border-line px-4 py-2 text-xs font-medium text-muted">{{ label }}</div>
    <div class="flex gap-3 p-2.5 pl-3 sm:p-3 sm:pl-4" :class="block ? 'items-start' : 'items-center'">
      <span v-if="!block" class="font-mono text-[12.5px] text-brand select-none sm:text-[13px]">{{ prompt ?? '$' }}</span>
      <div
        ref="scroller"
        class="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-[#dcd9d2] sm:text-[13px]"
        :class="more && 'fade-right'"
        @scroll.passive="measure"
      >
        <pre v-if="block">{{ text }}</pre>
        <code v-else class="whitespace-nowrap">{{ text }}</code>
      </div>
      <button
        type="button"
        class="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition hover:border-brand/60 hover:text-white"
        :aria-label="done ? t.copied : t.copy"
        :title="done ? t.copied : t.copy"
        @click="copy"
      >
        <Check v-if="done" class="size-4 text-ok" />
        <Copy v-else class="size-4" />
      </button>
    </div>
  </div>
</template>
