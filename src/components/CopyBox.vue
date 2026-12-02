<script setup lang="ts">
import { ref } from 'vue';
import { Check, Copy } from 'lucide-vue-next';
import { t } from '../i18n';

const props = defineProps<{ text: string; label?: string; prompt?: string; block?: boolean }>();
const done = ref(false);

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
    <div class="flex items-center gap-3 p-2.5 pl-3 sm:p-3 sm:pl-4">
      <span v-if="!block" class="mt-px font-mono text-sm text-brand select-none">{{ prompt ?? '$' }}</span>
      <pre v-if="block" class="min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-[#dcd9d2] [scrollbar-width:thin] sm:text-[13px]">{{ text }}</pre>
      <code v-else class="min-w-0 flex-1 overflow-x-auto pr-4 font-mono text-[12.5px] leading-relaxed whitespace-nowrap text-[#dcd9d2] [scrollbar-width:thin] max-sm:[scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:text-[13px]">{{ text }}</code>
      <button
        type="button"
        class="flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-xs text-muted transition hover:border-brand/60 hover:text-white"
        :aria-label="t.copy"
        @click="copy"
      >
        <Check v-if="done" class="size-3.5 text-ok" />
        <Copy v-else class="size-3.5" />
        <span class="hidden sm:inline">{{ done ? t.copied : t.copy }}</span>
      </button>
    </div>
  </div>
</template>
