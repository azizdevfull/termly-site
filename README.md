# Termly website

Landing page of [Termly](https://github.com/azizdevfull/termly), served at **https://termly.azizdevfull.uz**.

Vue 3 + Vite + Tailwind CSS, in Uzbek and English. Every push to `main` is built and deployed to GitHub Pages.

```bash
npm install
npm run dev      # http://127.0.0.1:5191
npm run build
```

- Texts: `src/i18n.ts` (both languages)
- Links and install commands: `src/config.ts`
- Download buttons pick the latest assets from GitHub Releases at runtime (`src/useRelease.ts`)
