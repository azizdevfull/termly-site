import { onMounted, ref } from 'vue';
import { links } from './config';

export type Os = 'mac' | 'win';

/** The user's OS, guessed from the browser (defaults to Windows). */
export function detectOs(): Os {
  const p = `${navigator.platform} ${navigator.userAgent}`;
  return /Mac|iPhone|iPad/i.test(p) ? 'mac' : 'win';
}

/** Latest release assets from GitHub (falls back to the releases page). */
export function useRelease() {
  const version = ref<string | null>(null);
  const win = ref(links.releases);
  const msi = ref(links.releases);
  const mac = ref(links.releases);
  onMounted(async () => {
    try {
      const r = await fetch('https://api.github.com/repos/azizdevfull/termly/releases/latest', { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) return;
      const rel = (await r.json()) as { tag_name: string; assets: { name: string; browser_download_url: string }[] };
      const find = (suffix: string) => rel.assets.find((a) => a.name.endsWith(suffix))?.browser_download_url;
      win.value = find('_x64-setup.exe') ?? links.releases;
      msi.value = find('_x64_en-US.msi') ?? links.releases;
      mac.value = find('_universal.dmg') ?? links.releases;
      version.value = rel.tag_name.replace(/^v/, '');
    } catch {
      // offline or rate-limited: buttons open the releases page instead
    }
  });
  return { version, win, msi, mac };
}
