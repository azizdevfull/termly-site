<script setup lang="ts">
import { computed, ref } from 'vue';
import { Activity, Apple, Bot, CheckCircle2, ChevronDown, Download, Eye, Hand, KeyRound, Menu, Monitor, PencilLine, Power, Server, ShieldCheck, SlidersHorizontal, Wrench, X } from 'lucide-vue-next';
import { locale, t, type Locale } from './i18n';
import { cmd, links } from './config';
import { detectOs, useRelease, type Os } from './useRelease';
import CopyBox from './components/CopyBox.vue';

const rel = useRelease();
const os = ref<Os>(detectOs());
const osName = (o: Os) => (o === 'mac' ? 'macOS' : 'Windows');
const primaryUrl = computed(() => (os.value === 'mac' ? rel.mac.value : rel.win.value));
const downloadLabel = computed(() => {
  const tpl = rel.version.value ? t.value.hero.downloadVersion : t.value.hero.download;
  return tpl.replace('{os}', osName(os.value)).replace('{v}', rel.version.value ?? '');
});

const menuOpen = ref(false);
const openFaq = ref<number | null>(0);
const agentTab = ref<'code' | 'desktop' | 'cursor'>('code');

const icons = { key: KeyRound, levels: SlidersHorizontal, hand: Hand, edit: PencilLine, activity: Activity, power: Power };
const readTools = ['list_hosts', 'system_overview', 'disk_usage', 'processes', 'service_status', 'read_logs', 'read_file', 'network', 'http_check', 'docker_ps', 'docker_logs'];
const writeTools = ['run_command', 'write_file', 'upload_file', 'restart_service', 'docker_restart'];
const ruleColor = { allow: 'text-ok border-ok/30 bg-ok/10', ask: 'text-warn border-warn/30 bg-warn/10', deny: 'text-bad border-bad/30 bg-bad/10' } as const;

const nav = computed(() => [
  { href: '#how', label: t.value.nav.how },
  { href: '#safety', label: t.value.nav.safety },
  { href: '#install', label: t.value.nav.install },
  { href: '#agents', label: t.value.nav.agents },
  { href: '#faq', label: t.value.nav.faq },
]);
const setLocale = (l: Locale) => (locale.value = l);
const year = new Date().getFullYear();
</script>

<template>
  <div class="min-h-screen overflow-x-clip">
    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <div class="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a href="#" class="flex items-center gap-2.5 font-semibold">
          <img src="/icon.svg" alt="" width="28" height="28" class="size-7 rounded-lg" />
          Termly
        </a>
        <nav class="hidden items-center gap-6 text-sm text-muted lg:flex">
          <a v-for="n in nav" :key="n.href" :href="n.href" class="transition hover:text-white">{{ n.label }}</a>
        </nav>
        <div class="ml-auto flex items-center gap-2">
          <div class="flex rounded-lg border border-line p-0.5 text-xs font-medium" role="group" aria-label="Language">
            <button v-for="l in ['uz', 'en'] as Locale[]" :key="l" type="button" class="rounded-md px-2 py-1 uppercase transition" :class="locale === l ? 'bg-panel-2 text-white' : 'text-muted hover:text-white'" :aria-pressed="locale === l" @click="setLocale(l)">
              {{ l }}
            </button>
          </div>
          <a :href="links.repo" class="hidden rounded-lg p-2 text-muted transition hover:text-white sm:block" aria-label="GitHub">
            <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
          </a>
          <a href="#install" class="hidden items-center gap-2 rounded-lg bg-brand px-3.5 py-2 text-sm font-medium text-white transition hover:bg-brand/90 sm:flex">
            <Download class="size-4" /> {{ t.nav.install }}
          </a>
          <button type="button" class="rounded-lg p-2 text-muted lg:hidden" :aria-expanded="menuOpen" aria-label="Menu" @click="menuOpen = !menuOpen">
            <X v-if="menuOpen" class="size-5" />
            <Menu v-else class="size-5" />
          </button>
        </div>
      </div>
      <nav v-if="menuOpen" class="border-t border-line px-4 py-3 lg:hidden">
        <a v-for="n in nav" :key="n.href" :href="n.href" class="block rounded-lg px-2 py-2 text-sm text-muted hover:bg-panel hover:text-white" @click="menuOpen = false">{{ n.label }}</a>
      </nav>
    </header>

    <main>
      <!-- Hero -->
      <section class="relative">
        <div class="grid-bg pointer-events-none absolute inset-0" />
        <div class="pointer-events-none absolute -top-48 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]" />
        <div class="relative mx-auto max-w-6xl px-4 pt-12 pb-10 text-center sm:px-6 sm:pt-24 sm:pb-12">
          <span class="inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 px-3 py-1 text-xs text-muted">
            <span class="size-1.5 rounded-full bg-ok" /> {{ t.hero.badge }}
          </span>
          <h1 class="mx-auto mt-6 max-w-3xl text-[2.15rem] leading-tight font-semibold tracking-tight text-balance sm:text-6xl">
            {{ t.hero.title1 }}<br />
            <span class="bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-transparent">{{ t.hero.title2 }}</span>
          </h1>
          <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">{{ t.hero.lead }}</p>
          <div class="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a :href="primaryUrl" class="flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 font-medium text-white shadow-lg shadow-brand/25 transition hover:bg-brand/90">
              <Apple v-if="os === 'mac'" class="size-5" />
              <Monitor v-else class="size-5" />
              {{ downloadLabel }}
            </a>
            <a :href="links.repo" class="rounded-xl border border-line px-5 text-center py-3 font-medium text-[#dcd9d2] transition hover:border-muted/60 hover:text-white">{{ t.hero.github }}</a>
          </div>
          <p class="mt-3 text-xs text-muted">
            <a href="#install" class="underline decoration-line underline-offset-4 hover:text-white">{{ t.hero.other }}</a>
          </p>
          <div class="mx-auto mt-8 max-w-3xl">
            <p class="mb-2 text-xs text-muted">{{ t.hero.orInstall }}</p>
            <CopyBox v-if="os === 'mac'" :text="cmd.mac" />
            <CopyBox v-else :text="cmd.win" prompt="PS>" />
          </div>

          <!-- Approval mockup -->
          <div class="mx-auto mt-10 max-w-4xl overflow-hidden sm:mt-14 rounded-2xl border border-line bg-panel text-left shadow-2xl shadow-black/50">
            <div class="flex items-center gap-2 border-b border-line bg-panel-2 px-4 py-2.5">
              <span class="size-3 rounded-full bg-[#ff5f57]" /><span class="size-3 rounded-full bg-[#febc2e]" /><span class="size-3 rounded-full bg-[#28c840]" />
              <span class="ml-3 text-xs text-muted">Termly — web-prod</span>
            </div>
            <div class="grid md:grid-cols-[1.25fr_1fr]">
              <div class="border-line bg-[#0f1013] p-4 font-mono text-[12.5px] leading-relaxed text-[#cfcbc3] md:border-r">
                <p><span class="text-ok">deploy@web-prod</span>:<span class="text-sky-400">~</span>$ curl -sI https://shop.example | head -1</p>
                <p>HTTP/2 502</p>
                <p><span class="text-ok">deploy@web-prod</span>:<span class="text-sky-400">~</span>$ journalctl -u php8.3-fpm -n 2</p>
                <p class="text-warn">WARNING: [pool www] server reached pm.max_children</p>
                <p class="text-warn">WARNING: [pool www] seems busy, spawning 32 children</p>
                <p><span class="text-ok">deploy@web-prod</span>:<span class="text-sky-400">~</span>$ <span class="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-[#cfcbc3]" /></p>
              </div>
              <div class="space-y-3 p-4">
                <div class="flex items-center gap-2 text-sm font-medium">
                  <span class="flex size-7 items-center justify-center rounded-lg bg-brand/15 text-brand"><Bot class="size-4" /></span>
                  {{ t.demo.agent }}
                </div>
                <dl class="space-y-2 text-xs">
                  <div class="flex gap-2"><dt class="w-14 shrink-0 text-muted">{{ t.demo.host }}</dt><dd class="flex items-center gap-2 font-mono">web-prod <span class="rounded border border-warn/30 bg-warn/10 px-1.5 text-[10px] text-warn">{{ t.demo.level }}</span></dd></div>
                  <div class="flex gap-2"><dt class="w-14 shrink-0 text-muted">{{ t.demo.reason }}</dt><dd>{{ t.demo.reasonText }}</dd></div>
                </dl>
                <pre class="overflow-x-auto rounded-lg border border-line bg-bg p-2.5 font-mono text-[12px] text-cream">sudo systemctl restart php8.3-fpm</pre>
                <div class="flex justify-end gap-2 text-xs font-medium">
                  <span class="rounded-lg border border-line px-3 py-1.5 text-muted">{{ t.demo.deny }}</span>
                  <span class="rounded-lg border border-line px-3 py-1.5 text-muted">{{ t.demo.edit }}</span>
                  <span class="rounded-lg bg-brand px-3 py-1.5 text-white">{{ t.demo.approve }}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3 border-t border-line bg-panel-2 px-4 py-1.5 font-mono text-[11px] text-muted">
              <span class="flex items-center gap-1.5"><span class="size-1.5 rounded-full bg-ok" /> MCP 127.0.0.1:47821</span>
              <span class="hidden sm:inline">· {{ t.demo.activity }}: system_overview ✓ read_logs ✓ run_command …</span>
            </div>
          </div>

          <dl class="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div v-for="s in t.stats" :key="s.label" class="rounded-xl border border-line bg-panel/60 px-4 py-3">
              <dt class="text-xs text-muted">{{ s.label }}</dt>
              <dd class="mt-0.5 text-lg font-semibold whitespace-nowrap sm:text-xl">{{ s.value }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- How it works -->
      <section id="how" class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-[1.75rem] leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{{ t.how.title }}</h2>
          <p class="mt-3 text-muted">{{ t.how.lead }}</p>
        </div>
        <ol class="mt-8 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3">
          <li v-for="(s, i) in t.how.steps" :key="s.title" class="rounded-2xl border border-line bg-panel p-5 sm:p-6">
            <span class="flex size-9 items-center justify-center rounded-full border border-brand/40 bg-brand/10 font-mono text-sm text-brand">{{ i + 1 }}</span>
            <h3 class="mt-4 font-semibold">{{ s.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ s.text }}</p>
          </li>
        </ol>
      </section>

      <!-- Safety -->
      <section id="safety" class="relative border-y border-line bg-panel/40">
        <div class="pointer-events-none absolute top-1/4 -left-40 size-[420px] rounded-full bg-brand/8 blur-[120px]" />
        <div class="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div class="mx-auto max-w-3xl text-center">
            <span class="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-2">
              <ShieldCheck class="size-3.5" /> {{ t.safety.eyebrow }}
            </span>
            <h2 class="mt-5 text-[1.75rem] leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{{ t.safety.title }}</h2>
            <p class="mt-4 text-muted">{{ t.safety.lead }}</p>
          </div>
          <div class="mt-8 grid gap-3 sm:mt-12 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article v-for="f in t.safety.items" :key="f.title" class="rounded-2xl border border-line bg-panel p-5 transition hover:border-brand/40 sm:p-6">
              <span class="flex size-10 items-center justify-center rounded-xl bg-brand/12 text-brand">
                <component :is="icons[f.icon as keyof typeof icons]" class="size-5" />
              </span>
              <h3 class="mt-4 font-semibold">{{ f.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">{{ f.text }}</p>
            </article>
          </div>
          <div class="mt-4 grid items-center gap-6 rounded-2xl border border-line bg-panel p-5 sm:mt-6 sm:gap-8 sm:p-6 lg:grid-cols-2">
            <div>
              <h3 class="font-semibold">{{ t.safety.rulesTitle }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">{{ t.safety.rulesText }}</p>
            </div>
            <ul class="space-y-2 font-mono text-[12.5px]">
              <li v-for="r in t.safety.rules" :key="r.pattern" class="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 rounded-lg border border-line bg-bg px-3 py-2 sm:grid-cols-[auto_1fr_auto]">
                <span class="w-14 rounded border px-1.5 text-center text-[11px]" :class="ruleColor[r.kind as keyof typeof ruleColor]">{{ r.kind }}</span>
                <span class="min-w-0 break-words text-cream">{{ r.pattern }}</span>
                <span class="col-start-2 text-[11px] text-muted sm:col-start-auto">{{ r.scope }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Tools + client -->
      <section class="mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:gap-6 sm:px-6 sm:py-20 lg:grid-cols-2">
        <div class="rounded-2xl border border-line bg-panel p-5 sm:p-6">
          <h2 class="text-2xl font-semibold tracking-tight">{{ t.tools.title }}</h2>
          <p class="mt-2 text-sm text-muted">{{ t.tools.lead }}</p>
          <h3 class="mt-6 flex items-center gap-2 text-sm font-medium"><Eye class="size-4 text-ok" /> {{ t.tools.read }}</h3>
          <div class="mt-3 flex flex-wrap gap-2">
            <code v-for="n in readTools" :key="n" class="rounded-md border border-line bg-bg px-2 py-1 font-mono text-xs text-[#dcd9d2]">{{ n }}</code>
          </div>
          <h3 class="mt-6 flex items-center gap-2 text-sm font-medium"><Wrench class="size-4 text-warn" /> {{ t.tools.write }}</h3>
          <div class="mt-3 flex flex-wrap gap-2">
            <code v-for="n in writeTools" :key="n" class="rounded-md border border-warn/30 bg-warn/5 px-2 py-1 font-mono text-xs text-[#f1d39a]">{{ n }}</code>
          </div>
        </div>
        <div class="rounded-2xl border border-line bg-panel p-5 sm:p-6">
          <h2 class="text-2xl font-semibold tracking-tight">{{ t.client.title }}</h2>
          <p class="mt-2 text-sm text-muted">{{ t.client.lead }}</p>
          <ul class="mt-6 space-y-3">
            <li v-for="c in t.client.items" :key="c" class="flex gap-3 text-sm">
              <CheckCircle2 class="mt-0.5 size-4 shrink-0 text-ok" /> {{ c }}
            </li>
          </ul>
        </div>
      </section>

      <!-- Install -->
      <section id="install" class="border-y border-line bg-panel/40">
        <div class="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <div class="text-center">
            <h2 class="text-[1.75rem] leading-tight font-semibold tracking-tight sm:text-4xl">{{ t.install.title }}</h2>
            <p class="mt-3 text-muted">{{ t.install.lead }}</p>
          </div>

          <div class="mx-auto mt-8 flex w-fit rounded-xl sm:mt-10 border border-line bg-panel p-1 text-sm font-medium" role="tablist">
            <button v-for="o in ['mac', 'win'] as Os[]" :key="o" type="button" role="tab" :aria-selected="os === o" class="flex items-center gap-2 rounded-lg px-4 py-2 transition" :class="os === o ? 'bg-panel-2 text-white' : 'text-muted hover:text-white'" @click="os = o">
              <Apple v-if="o === 'mac'" class="size-4" />
              <Monitor v-else class="size-4" />
              {{ o === 'mac' ? t.install.mac : t.install.win }}
            </button>
          </div>

          <div class="mt-6 space-y-4">
            <template v-if="os === 'mac'">
              <CopyBox :label="t.install.macHow" :text="cmd.mac" />
              <p class="text-sm text-muted">{{ t.install.macWhere }}</p>
              <h3 class="pt-4 font-semibold">{{ t.install.optionsTitle }}</h3>
              <CopyBox :label="t.install.pin" :text="cmd.macPin" />
              <CopyBox :label="t.install.force" :text="cmd.macForce" />
              <CopyBox :label="t.install.dir" :text="cmd.macDir" />
              <p class="text-sm text-muted">{{ t.install.skip }}</p>
            </template>
            <template v-else>
              <CopyBox :label="t.install.winHow" :text="cmd.win" prompt="PS>" />
              <p class="text-sm text-muted">{{ t.install.winWhere }}</p>
              <h3 class="pt-4 font-semibold">{{ t.install.optionsTitle }}</h3>
              <CopyBox :label="t.install.pin" :text="cmd.winPin" prompt="PS>" />
              <CopyBox :label="t.install.force" :text="cmd.winForce" prompt="PS>" />
              <p class="text-sm text-muted">{{ t.install.skip }}</p>
            </template>

            <div class="rounded-xl border border-line bg-panel p-5">
              <h3 class="font-medium">{{ t.install.manualTitle }}<span v-if="rel.version.value" class="ml-2 font-mono text-xs text-muted">v{{ rel.version.value }}</span></h3>
              <p class="mt-1 text-sm text-muted">{{ t.install.manualText }}</p>
              <div class="mt-4 grid gap-2 sm:flex sm:flex-wrap">
                <a :href="rel.mac.value" class="flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition sm:py-2" :class="os === 'mac' ? 'border-brand bg-brand text-white hover:bg-brand/90' : 'border-line hover:border-brand/60'"><Download class="size-4" /> {{ t.install.dmg }}</a>
                <a :href="rel.win.value" class="flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition sm:py-2" :class="os === 'win' ? 'border-brand bg-brand text-white hover:bg-brand/90' : 'border-line hover:border-brand/60'"><Download class="size-4" /> {{ t.install.exe }}</a>
                <a :href="rel.msi.value" class="flex items-center justify-center gap-2 rounded-lg border border-line px-3.5 py-2.5 text-sm font-medium transition hover:border-brand/60 sm:py-2"><Download class="size-4" /> {{ t.install.msi }}</a>
              </div>
            </div>

            <p class="flex gap-2 rounded-xl border border-warn/30 bg-warn/5 p-4 text-sm leading-relaxed text-[#f1d39a]">
              <ShieldCheck class="mt-0.5 size-4 shrink-0" /> {{ os === 'mac' ? t.install.macWarn : t.install.winWarn }}
            </p>
            <p class="text-sm text-muted">{{ t.install.updates }}</p>
            <div class="rounded-xl border border-line bg-panel p-5 text-sm">
              <h3 class="font-medium">{{ t.install.uninstallTitle }}</h3>
              <p class="mt-1 text-muted">{{ os === 'mac' ? t.install.uninstallMac : t.install.uninstallWin }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Agents -->
      <section id="agents" class="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <div class="text-center">
          <h2 class="text-[1.75rem] leading-tight font-semibold tracking-tight sm:text-4xl">{{ t.agents.title }}</h2>
          <p class="mx-auto mt-3 max-w-2xl text-muted">{{ t.agents.lead }}</p>
        </div>
        <div class="mt-8 grid grid-cols-3 gap-1 rounded-xl border border-line bg-panel p-1 text-xs font-medium sm:mx-auto sm:mt-10 sm:flex sm:w-fit sm:text-sm" role="tablist">
          <button v-for="a in (['code', 'desktop', 'cursor'] as const)" :key="a" type="button" role="tab" :aria-selected="agentTab === a" class="rounded-lg px-2 py-2 transition sm:px-4" :class="agentTab === a ? 'bg-panel-2 text-white' : 'text-muted hover:text-white'" @click="agentTab = a">
            {{ a === 'code' ? t.agents.claudeCode : a === 'desktop' ? t.agents.claudeDesktop : t.agents.cursor }}
          </button>
        </div>
        <div class="mt-6 space-y-3">
          <template v-if="agentTab === 'code'">
            <p class="text-sm text-muted">{{ t.agents.claudeCodeText }}</p>
            <CopyBox :text="cmd.claudeCode" />
          </template>
          <template v-else-if="agentTab === 'desktop'">
            <p class="text-sm text-muted">{{ t.agents.claudeDesktopText }}</p>
            <CopyBox :text="cmd.claudeDesktop" block />
          </template>
          <template v-else>
            <p class="text-sm text-muted">{{ t.agents.cursorText }}</p>
            <CopyBox :text="cmd.cursor" block />
          </template>
          <p class="flex items-center gap-2 pt-2 text-sm text-muted"><Server class="size-4 shrink-0 text-brand" /> {{ t.agents.last }}</p>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="mx-auto max-w-3xl px-4 pb-16 sm:px-6 sm:pb-24">
        <h2 class="text-center text-[1.75rem] leading-tight font-semibold tracking-tight sm:text-4xl">{{ t.faq.title }}</h2>
        <div class="mt-10 divide-y divide-line rounded-2xl border border-line bg-panel">
          <div v-for="(f, i) in t.faq.items" :key="f.q">
            <button type="button" class="flex w-full items-center gap-3 px-5 py-4 text-left font-medium" :aria-expanded="openFaq === i" @click="openFaq = openFaq === i ? null : i">
              <span class="flex-1">{{ f.q }}</span>
              <ChevronDown class="size-4 shrink-0 text-muted transition" :class="openFaq === i && 'rotate-180'" />
            </button>
            <p v-show="openFaq === i" class="px-5 pb-5 text-sm leading-relaxed text-muted">{{ f.a }}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <span class="flex items-center gap-2">
          <img src="/icon.svg" alt="" width="20" height="20" class="size-5 rounded" />
          © {{ year }} Termly · <a :href="links.author" class="text-[#dcd9d2] hover:text-white">Azizbek Isroilov</a>
        </span>
        <nav class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:ml-auto">
          <a :href="links.repo" class="hover:text-white">GitHub</a>
          <a :href="links.roadmap" class="hover:text-white">{{ t.footer.roadmap }}</a>
          <a :href="links.security" class="hover:text-white">{{ t.footer.security }}</a>
          <a :href="links.issues" class="hover:text-white">{{ t.footer.issues }}</a>
        </nav>
      </div>
    </footer>
  </div>
</template>
