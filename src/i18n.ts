import { computed, ref, watch } from 'vue';

export type Locale = 'uz' | 'en';

const en = {
  nav: { how: 'How it works', safety: 'Safety', install: 'Install', agents: 'Connect an agent', faq: 'FAQ' },
  copy: 'Copy',
  copied: 'Copied',
  hero: {
    badge: 'Free and open source · Windows and macOS',
    title1: 'Agents do the work.',
    title2: 'You keep the keys.',
    lead: 'Termly is a local-first SSH client that lets AI agents (Claude Code, Claude Desktop, Cursor and others) manage your servers through MCP, while every risky action stays under your control.',
    download: 'Download for {os}',
    downloadVersion: 'Download {v} for {os}',
    other: 'Other platforms',
    github: 'Source on GitHub',
    orInstall: 'or install from the terminal:',
    newBadge: 'New in 0.8: root commands through sudo',
  },
  shots: {
    activity: 'Terminal on web-prod with the live AI activity panel',
    approve: 'An agent asks to restart a service as root: you see the reason and can edit the command',
    agents: 'Each agent gets its own token, with copy-ready setup',
  },
  stats: [
    { value: '0', label: 'secrets the agent sees' },
    { value: 'Rust', label: 'native core' },
    { value: '127.0.0.1', label: 'gateway only' },
    { value: 'Win + macOS', label: 'platforms' },
  ],
  how: {
    title: 'How it works',
    lead: 'Termly sits between the agent and your servers. The agent talks to Termly; Termly talks SSH.',
    steps: [
      { title: 'Add your servers', text: 'Add hosts by hand or import them from ~/.ssh/config. Passwords and keys go to the OS keychain, never to the agent.' },
      { title: 'Connect an agent', text: 'Turn agent access on and give each client its own token. The MCP gateway listens on 127.0.0.1:47821 only.' },
      { title: 'Approve what matters', text: 'Reads run freely. Changes on “ask” hosts and every risky command wait for your click, with the agent’s reason next to it.' },
    ],
  },
  safety: {
    eyebrow: 'Safety layer',
    title: 'Raw SSH keys for an agent means trusting it with everything',
    lead: 'Termly gives agents just enough to do the job, and shows you everything they do.',
    items: [
      { icon: 'key', title: 'Agents never see secrets', text: 'Hosts are addressed by alias. Addresses, passwords and keys stay inside Termly.' },
      { icon: 'levels', title: 'Per-host access levels', text: 'read-only, ask or auto. New hosts start on ask.' },
      { icon: 'hand', title: 'Risky commands always ask', text: 'rm, reboot, kill, firewall changes, DROP TABLE and friends ask even on auto hosts. rm -rf / and mkfs are refused outright.' },
      { icon: 'edit', title: 'Edit before you approve', text: 'Change the command in the approval dialog, or read the diff of a file before it is written. A backup is kept automatically.' },
      { icon: 'activity', title: 'Live activity and audit log', text: 'Every call shows up live in the AI activity panel and is appended to audit.jsonl in the app data folder.' },
      { icon: 'power', title: 'One kill switch', text: 'Stop all turns access off and cancels everything in flight. Each agent can also be turned off, re-keyed or removed.' },
    ],
    rulesTitle: 'Rules for the details',
    rulesText: 'Refine access per host, per tag or everywhere: allow, always ask or deny for a command or path pattern. The most specific rule wins. Allow rules never match chained commands (a; b, $(…), pipes), blocked commands stay blocked, read-only hosts stay read-only. Reading files that may hold secrets and uploading files from your computer always ask.',
  },
  root: {
    eyebrow: 'New in 0.8',
    title: 'Root commands, without handing over root',
    lead: 'Most servers are reached as a regular user. Agents can now still do admin work: run commands and read, write or upload files as root through sudo. The Docker and service tools use sudo by themselves.',
    modesTitle: 'Where sudo gets its password, set per host',
    modes: [
      { name: 'No password', text: 'Only where sudoers allows NOPASSWD.' },
      { name: 'Login password', text: 'The password you log in with, on password logins.' },
      { name: 'Sudo password', text: 'A separate password, kept in the OS keychain.' },
    ],
    points: [
      'Agents never see the password: Termly hands it to sudo itself.',
      'Every change asked for as root waits for your approval, marked “as root”.',
      'Hosts where you log in as root need nothing extra.',
    ],
  },
  tools: {
    title: 'What an agent can do',
    lead: 'A focused set of MCP tools, each with timeouts, output limits and rate limits.',
    read: 'Read-only',
    write: 'Change things (follow your access level)',
  },
  client: {
    title: 'And a full SSH client for you',
    lead: 'Use Termly as your everyday terminal too.',
    items: [
      'Terminal tabs with xterm.js, themes, font and cursor settings',
      'Split panes: up to 4 terminals per tab',
      'Broadcast typing to every pane of a tab',
      'Snippets for commands you run often',
      'Auto-reconnect and session restore',
      'Jump hosts and ProxyJump chains',
      'Host key verification against known_hosts',
      'Command palette (Ctrl/Cmd+K)',
    ],
  },
  install: {
    title: 'Install',
    lead: 'One command, no admin rights. Run it again to update; after that, the app updates itself.',
    mac: 'macOS',
    win: 'Windows',
    macHow: 'Open Terminal and run:',
    winHow: 'Open PowerShell and run:',
    macWhere: 'Installs Termly.app into /Applications when it is writable, otherwise ~/Applications. No sudo. Works on Apple Silicon and Intel (universal build).',
    winWhere: 'Installs the latest release for the current user, without administrator rights.',
    optionsTitle: 'Options',
    pin: 'Install a specific version',
    force: 'Reinstall the same version',
    dir: 'Install into another folder',
    skip: 'If that version is already installed, nothing is downloaded.',
    manualTitle: 'Or download an installer',
    manualText: 'Signed update packages and installers are on GitHub Releases.',
    dmg: 'macOS (.dmg, universal)',
    exe: 'Windows (.exe setup)',
    msi: 'Windows (.msi)',
    macWarn: 'The app is not notarized yet. The terminal installer avoids the Gatekeeper prompt. If you open the .dmg instead and macOS blocks it, right-click Termly.app → Open, or allow it in System Settings → Privacy & Security.',
    winWarn: 'The installer is not code-signed yet, so Windows may show a SmartScreen warning: click “More info”, then “Run anyway”.',
    updates: 'Updates: Termly checks GitHub Releases and installs signed updates from inside the app.',
    uninstallTitle: 'Uninstall',
    uninstallMac: 'macOS: quit Termly and move Termly.app to the Trash.',
    uninstallWin: 'Windows: Settings → Apps → Termly → Uninstall.',
  },
  agents: {
    title: 'Connect an agent',
    lead: 'In Termly click “Connect an agent” (or “MCP off” in the status bar) and turn agent access on. Add an agent per client; each gets its own token, and Termly shows the exact setup to copy.',
    claudeCode: 'Claude Code',
    claudeCodeText: 'Run in your terminal, with the token Termly gives you:',
    claudeDesktop: 'Claude Desktop',
    claudeDesktopText: 'Termly runs as a stdio bridge to the running app. Add to claude_desktop_config.json (Termly fills in the path and id):',
    cursor: 'Cursor and others',
    cursorText: 'Any client with streamable HTTP: the URL plus the Authorization header.',
    last: 'Finally, give each host an access level in its settings: read-only, ask or auto.',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'Is it free?', a: 'Yes. Termly is free and open source. No account is needed.' },
      { q: 'Does the agent get my SSH keys or passwords?', a: 'No. Agents see host aliases, tags and access levels only. Secrets stay in the OS keychain (Windows Credential Manager or macOS Keychain) and Termly makes the SSH connection itself.' },
      { q: 'Can other programs or computers use the gateway?', a: 'The gateway listens on 127.0.0.1 only, and every agent needs its own bearer token. You can turn an agent off, give it a new token, or turn all access off at once.' },
      { q: 'Can agents run commands as root?', a: 'Yes, since 0.8. Where you log in as a regular user, agents run commands and file tools through sudo. The host settings say where sudo gets its password; the agent never sees it, and every change as root needs your approval.' },
      { q: 'Which agents work with Termly?', a: 'Any MCP client: Claude Code, Claude Desktop, Cursor, VS Code and others that support streamable HTTP or stdio.' },
      { q: 'Does Termly send my data anywhere?', a: 'No. Hosts, logs and rules live on your computer. Termly connects to your servers and to GitHub to check for updates.' },
      { q: 'What about prompt injection from server output?', a: 'Tool output is marked as untrusted for the agent, and risky follow-up actions always go through your approval.' },
      { q: 'Linux?', a: 'Windows and macOS for now. The code builds on Linux for development.' },
    ],
  },
  footer: { issues: 'Report an issue', roadmap: 'Roadmap', security: 'Security' },
};

type Messages = typeof en;

const uz: Messages = {
  nav: { how: 'Qanday ishlaydi', safety: 'Xavfsizlik', install: 'Oʻrnatish', agents: 'Agent ulash', faq: 'Savollar' },
  copy: 'Nusxalash',
  copied: 'Nusxalandi',
  hero: {
    badge: 'Bepul va ochiq kodli · Windows va macOS',
    title1: 'Ishni agent qiladi.',
    title2: 'Kalitlar sizda qoladi.',
    lead: 'Termly — local-first SSH klient. AI agentlar (Claude Code, Claude Desktop, Cursor va boshqalar) serverlaringizni MCP orqali boshqaradi, har bir xavfli amal esa sizning nazoratingizda qoladi.',
    download: '{os} uchun yuklab olish',
    downloadVersion: '{os} uchun {v} ni yuklab olish',
    other: 'Boshqa platformalar',
    github: 'GitHubʼdagi kodi',
    orInstall: 'yoki terminal orqali oʻrnating:',
    newBadge: '0.8 da yangi: sudo orqali root buyruqlar',
  },
  shots: {
    activity: 'web-prod terminali va jonli AI faoliyati paneli',
    approve: 'Agent servisni root sifatida qayta ishga tushirmoqchi: sababini koʻrasiz, buyruqni tahrirlashingiz mumkin',
    agents: 'Har bir agentning oʻz tokeni va tayyor sozlamasi bor',
  },
  stats: [
    { value: '0', label: 'agent koʻradigan sir' },
    { value: 'Rust', label: 'tezkor yadro' },
    { value: '127.0.0.1', label: 'faqat lokal gateway' },
    { value: 'Win + macOS', label: 'platformalar' },
  ],
  how: {
    title: 'Qanday ishlaydi',
    lead: 'Termly agent va serverlaringiz oʻrtasida turadi. Agent Termly bilan gaplashadi, Termly esa SSH orqali.',
    steps: [
      { title: 'Serverlarni qoʻshing', text: 'Serverlarni qoʻlda qoʻshing yoki ~/.ssh/config dan import qiling. Parol va kalitlar OS keychainʼda saqlanadi, agentga hech qachon berilmaydi.' },
      { title: 'Agentni ulang', text: 'Agent ruxsatini yoqing va har bir klientga alohida token bering. MCP gateway faqat 127.0.0.1:47821 da tinglaydi.' },
      { title: 'Muhimini tasdiqlang', text: 'Oʻqish erkin bajariladi. “ask” serverlardagi oʻzgarishlar va har bir xavfli buyruq agent sababi bilan birga sizning bosishingizni kutadi.' },
    ],
  },
  safety: {
    eyebrow: 'Xavfsizlik qatlami',
    title: 'Agentga SSH kalitni berish — unga hamma narsani ishonib topshirish degani',
    lead: 'Termly agentga ish uchun yetarlicha beradi va qilgan hamma ishini sizga koʻrsatadi.',
    items: [
      { icon: 'key', title: 'Agent sirlarni koʻrmaydi', text: 'Serverlarga alias orqali murojaat qilinadi. Manzil, parol va kalitlar Termly ichida qoladi.' },
      { icon: 'levels', title: 'Har bir server uchun daraja', text: 'read-only, ask yoki auto. Yangi serverlar ask bilan boshlanadi.' },
      { icon: 'hand', title: 'Xavfli buyruqlar doim soʻraydi', text: 'rm, reboot, kill, firewall, DROP TABLE va shunga oʻxshashlar auto serverlarda ham soʻraydi. rm -rf / va mkfs umuman rad etiladi.' },
      { icon: 'edit', title: 'Tasdiqlashdan oldin tahrirlang', text: 'Tasdiq oynasida buyruqni oʻzgartiring yoki fayl yozilishidan oldin diffni koʻring. Zaxira nusxa avtomatik saqlanadi.' },
      { icon: 'activity', title: 'Jonli faoliyat va audit log', text: 'Har bir chaqiruv AI faoliyati panelida jonli koʻrinadi va ilova papkasidagi audit.jsonl ga yoziladi.' },
      { icon: 'power', title: 'Bitta toʻxtatish tugmasi', text: 'Stop all ruxsatni oʻchiradi va bajarilayotgan hamma narsani bekor qiladi. Har bir agentni alohida oʻchirish, yangi token berish yoki olib tashlash mumkin.' },
    ],
    rulesTitle: 'Nozik sozlash uchun qoidalar',
    rulesText: 'Ruxsatni server, teg yoki hamma joy uchun aniqlashtiring: buyruq yoki yoʻl namunasi uchun allow, always ask yoki deny. Eng aniq qoida yutadi. Allow qoidalari zanjirli buyruqlarga (a; b, $(…), pipe) mos kelmaydi, bloklangan buyruqlar bloklangan, read-only serverlar read-only qoladi. Sir saqlashi mumkin boʻlgan fayllarni oʻqish va kompyuteringizdan fayl yuklash doim soʻraydi.',
  },
  root: {
    eyebrow: '0.8 versiyada yangi',
    title: 'Root buyruqlar — root huquqini topshirmasdan',
    lead: 'Koʻp serverlarga oddiy foydalanuvchi sifatida kiriladi. Endi agentlar baribir admin ishlarini bajara oladi: sudo orqali root sifatida buyruq ishga tushirish, fayl oʻqish, yozish va yuklash. Docker va servis vositalari sudoʼni oʻzi ishlatadi.',
    modesTitle: 'sudo parolni qayerdan oladi (har bir server uchun)',
    modes: [
      { name: 'No password', text: 'Faqat sudoersʼda NOPASSWD ruxsat berilgan joyda.' },
      { name: 'Login password', text: 'Kirish paroli — parol bilan kiriladigan serverlarda.' },
      { name: 'Sudo password', text: 'Alohida parol, OS keychainʼda saqlanadi.' },
    ],
    points: [
      'Agent parolni hech qachon koʻrmaydi: uni sudoʼga Termlyʼning oʻzi uzatadi.',
      'Root sifatida soʻralgan har bir oʻzgarish «as root» belgisi bilan sizning tasdiqingizni kutadi.',
      'root bilan kiriladigan serverlarda qoʻshimcha sozlash kerak emas.',
    ],
  },
  tools: {
    title: 'Agent nimalar qila oladi',
    lead: 'Aniq MCP vositalar toʻplami — har birida timeout, chiqish hajmi va soʻrovlar soni cheklovi bor.',
    read: 'Faqat oʻqish',
    write: 'Oʻzgartirish (server darajasiga qarab)',
  },
  client: {
    title: 'Va siz uchun toʻliq SSH klient',
    lead: 'Termlyʼni kundalik terminal sifatida ham ishlating.',
    items: [
      'xterm.js asosidagi terminal tablar, mavzular, shrift va kursor sozlamalari',
      'Split panes: bitta tabda 4 tagacha terminal',
      'Broadcast: yozganingizni tabdagi hamma panelga yuborish',
      'Tez-tez ishlatiladigan buyruqlar uchun snippetlar',
      'Avtomatik qayta ulanish va sessiyani tiklash',
      'Jump host va ProxyJump zanjirlari',
      'known_hosts boʻyicha host kalitini tekshirish',
      'Buyruqlar palitrasi (Ctrl/Cmd+K)',
    ],
  },
  install: {
    title: 'Oʻrnatish',
    lead: 'Bitta buyruq, administrator huquqi kerak emas. Yangilash uchun qayta ishga tushiring; keyin ilova oʻzini oʻzi yangilaydi.',
    mac: 'macOS',
    win: 'Windows',
    macHow: 'Terminalʼni oching va bajaring:',
    winHow: 'PowerShellʼni oching va bajaring:',
    macWhere: 'Termly.app /Applications ga (yozish mumkin boʻlsa), aks holda ~/Applications ga oʻrnatiladi. sudo kerak emas. Apple Silicon va Intel ikkalasida ishlaydi (universal build).',
    winWhere: 'Oxirgi relizni joriy foydalanuvchi uchun, administrator huquqisiz oʻrnatadi.',
    optionsTitle: 'Parametrlar',
    pin: 'Aniq versiyani oʻrnatish',
    force: 'Oʻsha versiyani qayta oʻrnatish',
    dir: 'Boshqa papkaga oʻrnatish',
    skip: 'Agar oʻsha versiya allaqachon oʻrnatilgan boʻlsa, hech narsa yuklab olinmaydi.',
    manualTitle: 'Yoki oʻrnatuvchini yuklab oling',
    manualText: 'Imzolangan yangilanishlar va oʻrnatuvchilar GitHub Releases sahifasida.',
    dmg: 'macOS (.dmg, universal)',
    exe: 'Windows (.exe setup)',
    msi: 'Windows (.msi)',
    macWarn: 'Ilova hali notarizatsiyadan oʻtmagan. Terminal orqali oʻrnatilsa Gatekeeper ogohlantirishi chiqmaydi. .dmg ni ochganingizda macOS bloklasa, Termly.app ustida oʻng tugma → Open, yoki System Settings → Privacy & Security da ruxsat bering.',
    winWarn: 'Oʻrnatuvchi hali raqamli imzolanmagan, shuning uchun Windows SmartScreen ogohlantirishi chiqishi mumkin: «More info», keyin «Run anyway» ni bosing.',
    updates: 'Yangilanish: Termly GitHub Releasesʼni tekshiradi va imzolangan yangilanishlarni ilova ichidan oʻrnatadi.',
    uninstallTitle: 'Oʻchirish',
    uninstallMac: 'macOS: Termlyʼni yoping va Termly.app ni Trashʼga tashlang.',
    uninstallWin: 'Windows: Settings → Apps → Termly → Uninstall.',
  },
  agents: {
    title: 'Agentni ulash',
    lead: 'Termlyʼda “Connect an agent” (yoki status bardagi “MCP off”) ni bosing va agent ruxsatini yoqing. Har bir klient uchun agent qoʻshing — har biri oʻz tokeniga ega, Termly nusxalash uchun tayyor sozlamani koʻrsatadi.',
    claudeCode: 'Claude Code',
    claudeCodeText: 'Termly bergan token bilan terminalda bajaring:',
    claudeDesktop: 'Claude Desktop',
    claudeDesktopText: 'Termly ishlab turgan ilovaga stdio koʻprik boʻlib ishlaydi. claude_desktop_config.json ga qoʻshing (yoʻl va id ni Termly toʻldiradi):',
    cursor: 'Cursor va boshqalar',
    cursorText: 'Streamable HTTP qoʻllaydigan har qanday klient: URL va Authorization header.',
    last: 'Oxirida har bir serverga sozlamalarida daraja bering: read-only, ask yoki auto.',
  },
  faq: {
    title: 'Savollar',
    items: [
      { q: 'Bepulmi?', a: 'Ha. Termly bepul va ochiq kodli. Akkaunt kerak emas.' },
      { q: 'Agent SSH kalit yoki parollarimni oladimi?', a: 'Yoʻq. Agent faqat server aliaslari, teglar va ruxsat darajalarini koʻradi. Sirlar OS keychainʼda (Windows Credential Manager yoki macOS Keychain) qoladi, SSH ulanishni Termlyʼning oʻzi qiladi.' },
      { q: 'Boshqa dasturlar yoki kompyuterlar gatewayʼdan foydalana oladimi?', a: 'Gateway faqat 127.0.0.1 da tinglaydi va har bir agentga oʻz bearer tokeni kerak. Agentni oʻchirish, yangi token berish yoki hamma ruxsatni birdan oʻchirish mumkin.' },
      { q: 'Agent root sifatida buyruq bajara oladimi?', a: 'Ha, 0.8 versiyadan boshlab. Oddiy foydalanuvchi bilan kiriladigan serverlarda agent buyruq va fayl vositalarini sudo orqali ishlatadi. sudo parolni qayerdan olishi server sozlamalarida belgilanadi; agent uni koʻrmaydi, root sifatidagi har bir oʻzgarish esa sizning tasdiqingizni talab qiladi.' },
      { q: 'Qaysi agentlar ishlaydi?', a: 'Har qanday MCP klient: Claude Code, Claude Desktop, Cursor, VS Code va streamable HTTP yoki stdio qoʻllaydigan boshqalar.' },
      { q: 'Termly maʼlumotlarimni biror joyga yuboradimi?', a: 'Yoʻq. Serverlar, loglar va qoidalar kompyuteringizda saqlanadi. Termly faqat serverlaringizga va yangilanish uchun GitHubʼga ulanadi.' },
      { q: 'Server chiqishidagi prompt injection-chi?', a: 'Vosita natijalari agent uchun ishonchsiz deb belgilanadi, xavfli keyingi amallar esa doim sizning tasdiqingizdan oʻtadi.' },
      { q: 'Linux?', a: 'Hozircha Windows va macOS. Kod ishlab chiqish uchun Linuxda ham yigʻiladi.' },
    ],
  },
  footer: { issues: 'Muammo haqida xabar', roadmap: 'Yoʻl xaritasi', security: 'Xavfsizlik' },
};

const messages: Record<Locale, Messages> = { en, uz };

function initial(): Locale {
  try {
    const saved = localStorage.getItem('locale');
    if (saved === 'uz' || saved === 'en') return saved;
  } catch {
    // storage blocked: fall through to the browser language
  }
  return /^(uz|ru)\b/i.test(navigator.language) ? 'uz' : 'en';
}

export const locale = ref<Locale>(initial());
export const t = computed(() => messages[locale.value]);

watch(
  locale,
  (l) => {
    document.documentElement.lang = l;
    try {
      localStorage.setItem('locale', l);
    } catch {
      // not saved: the choice lasts for this visit
    }
  },
  { immediate: true },
);
