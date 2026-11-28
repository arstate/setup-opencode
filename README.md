# setup-opencode

Konfigurasi siap pakai untuk **OpenCode V2 (`v2.4.1+`)** yang disinkronkan dengan setup mesin utama: **256K context window**, **64K output**, **WebUI Remote Control** (`opencode service` + Tailscale Funnel + `cli.json`), ekosistem skills `arstate/ai-agent-skills-universal`, MCP tools, custom subagents, dan slash commands.

## Isi Repository

- [`PROMPT_SETUP_OPENCODE_LAPTOP_BARU.md`](./PROMPT_SETUP_OPENCODE_LAPTOP_BARU.md) — Prompt 6-fase all-in-one untuk setup **laptop baru dari nol** (OpenCode V2 + `ai-agent-skills-universal` + `cli.json` + MCP + Subagents/Commands + Systemd + Tailscale Funnel WebUI Remote).
- [`PROMPT_UPGRADE_OPENCODE_V2_SKILLS.md`](./PROMPT_UPGRADE_OPENCODE_V2_SKILLS.md) — Prompt 5-fase surgical untuk **upgrade OpenCode V1 -> V2** atau re-sync mesin existing tanpa menimpa kredensial (`9router`, `9remote`, `service.json`).
- [`config/opencode.example.json`](./config/opencode.example.json) — Template OpenCode V2 (`256000` context + `65536` output untuk `9router/ag/gemini-4-hydrogen`, MCP `9remote`, `mindmap-engine`, `browse`, `figma-bridge`, `context-mode`, `opus-distills` auto-inject, `server.cors`, `permissions`, & `agents`).
- [`config/cli.json`](./config/cli.json) — Preferensi TUI/WebUI (`theme`, `diffs`, `session.tps`, `thinking: show`, `tabs.layout: vertical`, `attention`, `terminal`).
- [`config/service.example.json`](./config/service.example.json) — Template `service.json` untuk WebUI Remote (`127.0.0.1:49374` + password).
- [`config/plugin/nineRemoteNotify.js`](./config/plugin/nineRemoteNotify.js) — Plugin notifikasi status 9Remote untuk OpenCode V2.
- [`config/AGENTS.md`](./config/AGENTS.md) — Jembatan pemetaan tool Antigravity CLI -> OpenCode V2 (`read_file` -> `read`/`skill`, `bash` -> `shell`, `task` -> `subagent`, `ask_question` -> `question`, `explore` -> `explorer`).
- [`config/agents/`](./config/agents/) — Custom subagents: `critic-challenger` (read-only adversarial reviewer) & `verifier` (build/test/smoke-test validator).
- [`config/commands/`](./config/commands/) — Slash commands: `/boost`, `/teamwork`, `/swarm`, `/remote-control`, `/websearch`, `/debug`, `/design`, `/qa`.
- [`systemd/opencode-service.service`](./systemd/opencode-service.service) — Systemd user unit untuk auto-start `opencode service` (`127.0.0.1:49374`).

## Cara Pakai

### 1. Laptop Baru (Full Setup + WebUI Remote Identik)
1. Buka [`PROMPT_SETUP_OPENCODE_LAPTOP_BARU.md`](./PROMPT_SETUP_OPENCODE_LAPTOP_BARU.md).
2. Copy-paste isi prompt ke AI Agent di laptop baru.
3. AI Agent akan menanyakan password & hostname Tailscale pilihanmu, lalu menyalin `cli.json`, `plugin/`, `AGENTS.md`, `agents/`, `commands/`, `systemd/`, mengkonfigurasi `opencode.json` (256K context) + `service.json` (`127.0.0.1:49374`), dan mengaktifkan Tailscale Funnel HTTPS permanen.

### 2. Upgrade V1 -> V2 / Sinkronisasi Mesin Existing
1. Buka [`PROMPT_UPGRADE_OPENCODE_V2_SKILLS.md`](./PROMPT_UPGRADE_OPENCODE_V2_SKILLS.md).
2. Copy-paste isi prompt ke AI Agent.

### 3. Meta Ads & Instagram MCP (Repo Private)
Karena mengandung `META_ACCESS_TOKEN`, konfigurasi **Meta Ads & Instagram Graph API v22.0 MCP** disimpan terpisah di repo **private** [`arstate/meta-ads-mcp`](https://github.com/arstate/meta-ads-mcp).
