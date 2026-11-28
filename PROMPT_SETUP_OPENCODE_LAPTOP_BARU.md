# Prompt Final Setup OpenCode V2 + Skills + Remote Control (Laptop Baru)

Copy-paste seluruh isi prompt di bawah ini ke AI Agent di laptop baru lu:

```text
Kamu bertugas menginstal dan mengkonfigurasi ekosistem OpenCode V2 lengkap di laptop baru ini dari nol (atau meng-upgrade tanpa merusak integrasi `9router` / `9remote` jika sudah ada):
1. OpenCode V2 terbaru (`@opencode/cli`) + `opencode service` (port `49374`) + auto-start systemd.
2. Ekosistem skills `https://github.com/arstate/ai-agent-skills-universal` (`~/.agents/skills/`, `opus-distills`, `websearch`, dll) + `context-mode` & `mindmap-engine` MCP.
3. Custom Subagents (`critic-challenger`, `verifier`) & Slash Commands (`/boost`, `/teamwork`, `/swarm`, `/remote-control`, `/websearch`).
4. Akses publik HTTPS permanen tanpa `opencode pair` via **Tailscale Funnel** (`https://oc.<tailnet>.ts.net`) dengan password pilihan user.

WAJIB tanya user terlebih dahulu di awal (atau gunakan tool `question`) sebelum mengatur password Remote Control:
- Tanyakan: **"Mau pakai password apa untuk akses web publik OpenCode (`/remote-control`)? (Minimal 12 karakter, kombinasi huruf besar-kecil, angka, dan simbol; JANGAN pakai password lemah seperti `1509`)."**
- Tanyakan juga hostname Tailscale yang diinginkan (default: `oc`).

Setelah mendapat jawaban user, jalankan 6 Fase berikut secara berurutan dengan prinsip surgical diff (JANGAN menimpa kredensial existing secara membabi buta):

### FASE 1: Pre-Flight Audit, Backup, & Install OpenCode V2 Terbaru
1. Cek binary & versi: `which -a opencode opencode2 oc OC`, `opencode --version`, `npm list -g --depth=0 | grep opencode`.
2. Backup jika sudah ada config lama:
   - `[ -d ~/.config/opencode ] && cp -a ~/.config/opencode ~/.config/opencode.bak-$(date +%Y%m%d-%H%M%S)`
   - `[ -f ~/.gemini/AGENTS.md ] && cp -a ~/.gemini/AGENTS.md ~/.gemini/AGENTS.md.bak-$(date +%Y%m%d-%H%M%S)`
3. Jika paket V1 `opencode-ai` terpasang, hapus dulu (`npm uninstall -g opencode-ai`).
4. Install V2 terbaru via `npm install -g @opencode/cli` (atau `curl -fsSL https://opencode.ai/v2/install | bash`).
5. Pastikan single-source-of-truth di `$PATH` (`~/.npm-global/bin/opencode`) dan buat wrapper `oc` & `OC` di `~/.local/bin/` jika belum ada.

### FASE 2: Install `arstate/ai-agent-skills-universal` & MCP Tools
1. Clone atau pull repo:
   ```bash
   if [ -d "$HOME/ai-agent-skills-universal" ]; then
     cd "$HOME/ai-agent-skills-universal" && git pull origin main
   else
     git clone --depth 1 https://github.com/arstate/ai-agent-skills-universal.git "$HOME/ai-agent-skills-universal" && cd "$HOME/ai-agent-skills-universal"
   fi
   bash "OPUS DISTILLS/install-default-opus.sh"
   ```
2. Pastikan `context-mode` terpasang (`command -v context-mode || npm install -g context-mode`) dan `~/.agents/tools/mindmap-engine/mindmap_mcp.py` tersedia.

### FASE 3: Konfigurasi OpenCode V2 (`~/.config/opencode/` — Identik dengan Mesin Utama)
Clone repo referensi `https://github.com/arstate/setup-opencode.git` ke `/tmp/setup-opencode` (atau `$HOME/setup-opencode`) dan terapkan konfigurasi berikut secara identik:
1. **Copy langsung file non-rahasia dari repo `setup-opencode/config/` ke `~/.config/opencode/`:**
   - `config/cli.json` -> `~/.config/opencode/cli.json` (setting TUI/WebUI: `theme`, `diffs`, `session.tps: true`, `thinking: show`, `tabs.layout: vertical`, `attention`, dll).
   - `config/AGENTS.md` -> `~/.config/opencode/AGENTS.md` (jembatan pemetaan tool Antigravity -> OpenCode V2: `read_file` -> `read`/`skill`, `write_to_file`/`replace_file_content` -> `write`/`edit`, `bash`/`run_command` -> `shell`, `task` -> `subagent`, `ask_question` -> `question`, `explore` -> `explorer`).
   - `config/plugin/nineRemoteNotify.js` -> `~/.config/opencode/plugin/nineRemoteNotify.js` (plugin notifikasi status 9Remote V2).
2. **Konfigurasi `~/.config/opencode/opencode.json` berbasis `config/opencode.example.json` (pertahankan integrasi/token existing jika sudah ada):**
   - `server.cors`: masukkan origin Tailscale Funnel (`https://<hostname>.<tailnet>.ts.net`).
   - `providers.9router.models["ag/gemini-4-hydrogen"].limit`: **`{ "context": 256000, "output": 65536 }`** (256K context window + 64K output + `variants`: `low`, `medium`, `high`, `xhigh`).
   - `mcp.servers`: daftarkan `9remote`, `mindmap-engine` (`/usr/bin/python3 ~/.agents/tools/mindmap-engine/mindmap_mcp.py`), `browse` (`~/.local/bin/browse mcp`, `pool: true`), `figma-bridge` (`~/.bun/bin/bun ~/figma-bridge/server/index.ts`, `FIGMA_BRIDGE_SLIM=1`, `FIGMA_BRIDGE_COMPACT=1`), dan `context-mode`. (Untuk `meta-instagram` / Meta Ads MCP, clone dari repo private `arstate/meta-ads-mcp` jika dibutuhkan).
   - `instructions`: `["~/.agents/skills/opus-distills/SKILL.md"]`.
   - `permissions`: `[{ "action": "skill", "resource": "*", "effect": "allow" }]`.
   - `agents.build.system` memakai `subagent` (bukan `task`), dan `agents.plan.system` memakai `explorer` (bukan `explore`).

### FASE 4: Custom Subagents & Slash Commands Antigravity-Style
Copy seluruh file dari `setup-opencode/config/agents/` dan `setup-opencode/config/commands/` ke `~/.config/opencode/`, lalu verifikasi:
1. `agents/critic-challenger.md` (`mode: subagent`, read-only: deny `edit` & `shell`) — adversarial reviewer untuk bug, race condition, & keamanan.
2. `agents/verifier.md` (`mode: subagent`) — validator build, test suite, & smoke test nyata.
3. `commands/boost.md` (`/boost <masalah>`) — 3-phase deep reasoning paralel (`general` + `critic-challenger` -> fix -> `verifier`).
4. `commands/teamwork.md` (`/teamwork <goal>`) — 2-phase workflow (Phase 1 scoping interview & brief -> tunggu ACC -> Phase 2 eksekusi paralel).
5. `commands/swarm.md` (`/swarm <task>`) — parallel `subagent` dispatch.
6. `commands/websearch.md` (`/websearch <query/url>`) — memanggil CLI `websearch` (`9router` Google Grounding + Jina Reader).
7. `commands/remote-control.md` (`/remote-control [status|on|off|pair]`) — cek status atau toggle Tailscale Funnel (`tailscale funnel --bg 49374` / `tailscale funnel --https=443 off`).
8. `commands/debug.md`, `commands/design.md`, `commands/qa.md`.

### FASE 5: Setup WebUI Remote Control Publik Permanen (Identik: Tailscale Funnel + Systemd)
1. Install `tailscale` (via package manager OS) dan aktifkan daemon (`sudo systemctl enable --now tailscaled`).
2. Jalankan `sudo tailscale up --hostname=<hostname> --operator=$USER` -> berikan link auth Tailscale ke user untuk diklik 1x di browser.
3. Set konfigurasi tetap OpenCode di `~/.config/opencode/service.json` (`chmod 600`, sama persis dengan `config/service.example.json`):
   - `password`: `<PASSWORD_PILIHAN_USER>`
   - `hostname`: `127.0.0.1`
   - `port`: `49374`
4. Copy `setup-opencode/systemd/opencode-service.service` ke `~/.config/systemd/user/opencode-service.service` (sesuaikan path binary `opencode` jika berbeda) untuk auto-start `opencode service start` saat boot (`systemctl --user daemon-reload && systemctl --user enable opencode-service.service`), lalu jalankan `opencode service restart`.
5. Jalankan `tailscale funnel --bg 49374` (jika Funnel belum aktif di tailnet, berikan link `https://login.tailscale.com/f/funnel?...` ke user untuk diaktifkan).
6. Setelah sertifikat TLS Let's Encrypt terbit, tambahkan origin `https://<hostname>.<tailnet>.ts.net` ke `server.cors` di `opencode.json`.

### FASE 6: Verifikasi Nyata
1. Validasi JSON `opencode.json` & jalankan `opencode debug config` + `opencode mcp list` (0 error).
2. Verifikasi `opencode service status` (`http://127.0.0.1:49374`) dan `tailscale funnel status`.
3. Tes `curl -si -u 'opencode:<PASSWORD_PILIHAN_USER>' https://<hostname>.<tailnet>.ts.net/api/info` -> wajib `HTTP/1.1 200 OK`.
4. Laporkan ringkasan jujur: URL HTTPS publik permanen, Username (`opencode`), Password yang diset, daftar slash command aktif (`/boost`, `/teamwork`, `/swarm`, `/remote-control`, `/websearch`), serta status MCP & services.
```
