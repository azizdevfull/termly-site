/** Links and commands used across the site. */
const raw = 'https://raw.githubusercontent.com/azizdevfull/termly/main';

export const links = {
  repo: 'https://github.com/azizdevfull/termly',
  releases: 'https://github.com/azizdevfull/termly/releases/latest',
  issues: 'https://github.com/azizdevfull/termly/issues',
  roadmap: 'https://github.com/azizdevfull/termly/blob/main/ROADMAP.md',
  security: 'https://github.com/azizdevfull/termly/blob/main/SECURITY.md',
  mcp: 'https://modelcontextprotocol.io',
  author: 'https://github.com/azizdevfull',
};

export const cmd = {
  mac: `curl -fsSL ${raw}/install.sh | sh`,
  macPin: `curl -fsSL ${raw}/install.sh | TERMLY_VERSION=0.7.0 sh`,
  macForce: `curl -fsSL ${raw}/install.sh | TERMLY_FORCE=1 sh`,
  macDir: `curl -fsSL ${raw}/install.sh | TERMLY_INSTALL_DIR="$HOME/Applications" sh`,
  win: `irm ${raw}/install.ps1 | iex`,
  winPin: `$env:TERMLY_VERSION = '0.7.0'; irm ${raw}/install.ps1 | iex`,
  winForce: `$env:TERMLY_FORCE = '1'; irm ${raw}/install.ps1 | iex`,
  claudeCode: 'claude mcp add --transport http --scope user termly http://127.0.0.1:47821/mcp --header "Authorization: Bearer <token>"',
  claudeDesktop: `{
  "mcpServers": {
    "termly": { "command": "<Termly path>", "args": ["mcp", "--agent", "<id>"] }
  }
}`,
  cursor: `{
  "mcpServers": {
    "termly": {
      "url": "http://127.0.0.1:47821/mcp",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}`,
  dev: `git clone https://github.com/azizdevfull/termly
cd termly/app
npm install
npm run tauri dev`,
};
