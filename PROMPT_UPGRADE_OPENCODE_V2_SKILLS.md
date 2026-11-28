# Prompt Final: Upgrade OpenCode V1 -> V2 (`v2.4.1+`) & Adaptasi `arstate/ai-agent-skills-universal`

Copy-paste seluruh isi prompt di bawah ini ke AI Agent lu (berlaku untuk upgrade dari OpenCode V1 ke V2 maupun sinkronisasi ulang di mesin yang sudah berjalan):

```text
Kamu bertugas menginstal/meng-upgrade OpenCode ke versi terbaru (OpenCode V2), melakukan audit & sinkronisasi konfigurasi OpenCode V2 tanpa merusak setup existing (`9router`, `9remote`, `opencode service`), serta menginstal dan mengadaptasi ekosistem skills `https://github.com/arstate/ai-agent-skills-universal` agar 100% kompatibel dengan OpenCode V2 (bukan hanya Antigravity CLI).

WAJIB baca dokumentasi resmi dan repo terlebih dahulu sebelum mengubah file:
1. Cek rilis terbaru OpenCode di `https://api.github.com/repos/anomalyco/opencode/releases/latest` dan baca dokumentasi resmi di `https://opencode.ai/docs/`, `https://opencode.ai/docs/config/`, `https://opencode.ai/docs/migrate-v1/`, `https://opencode.ai/docs/agents/`, dan `https://opencode.ai/docs/skills/`.
2. Baca detail repo `https://github.com/arstate/ai-agent-skills-universal` (`README.md`, `OPUS DISTILLS/install-default-opus.sh`, dan `OPUS DISTILLS/skills/opus-distills/scripts/setup_context_mode.sh`).
3. Cek juga referensi konfigurasi V2 di `https://github.com/arstate/setup-opencode` (`config/opencode.example.json`, `config/AGENTS.md`, `config/agents/`, `config/commands/`).

Jalankan 5 Fase berikut secara berurutan dengan prinsip surgical diff (JANGAN menimpa config/kredensial existing secara membabi buta):

### FASE 1: Pre-Flight Audit, Backup, & Install/Upgrade OpenCode V2 Terbaru
1. **Audit binary & daemon aktif terlebih dahulu:**
   - Jalankan `which -a opencode opencode2 oc OC`, `opencode --version`, `npm list -g --depth=0 | grep opencode`, dan `ps aux | grep -E 'opencode|9remote|9router'`.
   - Cek status service (`opencode service status` jika tersedia). **PENTING:** Jangan membunuh sesi OpenCode tempat kamu sedang berjalan jika kamu dijalankan dari dalam OpenCode; jika ada background `opencode service` (port `49374`), hentikan dengan aman (`opencode service stop`) sebelum mengganti binary.
2. **Backup wajib sebelum menyentuh apa pun:**
   - `cp -a ~/.config/opencode ~/.config/opencode.bak-$(date +%Y%m%d-%H%M%S)`
   - `[ -f ~/.gemini/AGENTS.md ] && cp -a ~/.gemini/AGENTS.md ~/.gemini/AGENTS.md.bak-$(date +%Y%m%d-%H%M%S)`
   - `[ -d ~/.agents/skills ] && cp -a ~/.agents/skills ~/.agents/skills.bak-$(date +%Y%m%d-%H%M%S)`
3. **Install / upgrade ke OpenCode V2 terbaru (`v2.4.1` atau lebih baru):**
   - Jika paket V1 `opencode-ai` masih terpasang via npm, hapus dulu (`npm uninstall -g opencode-ai`) sesuai aturan resmi `migrate-v1`.
   - Install V2 menggunakan installer resmi `curl -fsSL https://opencode.ai/v2/install | bash` (WAJIB `/v2/install`, bukan `/install` agar tidak downgrade ke V1) atau `npm install -g @opencode/cli`.
   - Pastikan **single-source-of-truth** di `$PATH`: periksa `~/.local/bin/`, `~/.npm-global/bin/`, dan `~/.opencode/bin/` agar tidak ada binary V1 yang membayangi V2, dan pastikan alias `oc` / `OC` di `~/.bashrc` & `~/.zshrc` mengarah ke binary V2 terbaru (`opencode --version`).

### FASE 2: Install `arstate/ai-agent-skills-universal`
1. Clone atau pull repo resmi lalu jalankan installer bawaannya:
   ```bash
   if [ -d "$HOME/ai-agent-skills-universal" ]; then
     cd "$HOME/ai-agent-skills-universal" && git pull origin main
   else
     git clone --depth 1 https://github.com/arstate/ai-agent-skills-universal.git "$HOME/ai-agent-skills-universal" && cd "$HOME/ai-agent-skills-universal"
   fi
   bash "OPUS DISTILLS/install-default-opus.sh"
   ```
2. Verifikasi `~/.agents/skills/` (berisi `opus-distills`, `web-planning`, `web-design`, `web-builder`, `web-debugging`, `web-optimization`, `chrome-browser-control`, `pdf-deck`, `svg-gen`, `tts-gen`, `upscale-img`, `humanizer`, `figma-design`, `remotion`, `websearch`, dll), `~/.agents/tools/`, serta symlink di `~/.local/bin/` terpasang lengkap.
3. Jika `~/.gemini/AGENTS.md` sebelumnya punya kustomisasi lokal, bandingkan dengan backup agar tidak ada aturan penting yang hilang.

### FASE 3: Surgical Audit & Sinkronisasi Konfigurasi OpenCode V2 (`~/.config/opencode/`)
**PERINGATAN:** `~/.config/opencode/opencode.json` dan `plugin/nineRemoteNotify.js` mungkin SUDAH memakai format V2. **Inspeksi dulu, terapkan surgical diff saja—DILARANG menulis ulang dari template kosong.**
1. **Pertahankan 100% integrasi & kredensial existing di `~/.config/opencode/opencode.json`:**
   - `server.cors` (misal `https://oc.tail883b10.ts.net`)
   - `providers.9router` (`package`, `settings.baseURL: "http://127.0.0.1:20128/v1"`, `settings.apiKey`, `models["ag/gemini-4-hydrogen"]` + `variants`)
   - `model`: `{ "providerID": "9router", "model": "ag/gemini-4-hydrogen" }`
   - `mcp.servers.9remote` (`url: "http://127.0.0.1:2208/mcp"`, `headers.Authorization`, `headers.x-9remote-session`)
   - `instructions`: `["~/.agents/skills/opus-distills/SKILL.md"]`
   - `permissions`: `[{ "action": "skill", "resource": "*", "effect": "allow" }]`
2. **Perbaiki gap V2 yang ditemukan:**
   - Pastikan `mcp.servers` juga mendaftarkan **`context-mode`** (`{"type": "local", "command": ["context-mode"], "disabled": false}`) dan **`mindmap-engine`** (`{"type": "local", "command": ["python3", "~/.agents/tools/mindmap-engine/mindmap_mcp.py"], "disabled": false}`) — karena `setup_context_mode.sh` bawaan repo hanya mendaftarkannya ke `~/.gemini/*/settings.json`.
   - Di `agents.build.system`, ganti referensi tool `` `task` `` menjadi `` `subagent` ``.
   - Di `agents.plan.system`, selaraskan nama subagent (`explorer` vs `explore`) sesuai definisi aktual.
   - Pastikan semua agents (`build`, `plan`, `explorer`, `security-auditor`, `qa-cdp`) serta `~/.config/opencode/agents/{critic-challenger.md,verifier.md}` dan `~/.config/opencode/commands/*.md` (`boost`, `debug`, `design`, `qa`, `remote-control`, `swarm`, `teamwork`, `websearch`) memakai nama tool V2 (`subagent`, `shell`, `read`, `edit`, `write`, `question`, `skill`).
   - Cek `~/.config/opencode/package.json` (dan `~/.opencode/package.json` jika ada): jika `@opencode-ai/plugin` masih pin ke `1.19.6`, sinkronkan/update agar kompatibel dengan V2, dan pastikan `plugin/nineRemoteNotify.js` tetap memakai API V2 (`setup(api)`).

### FASE 4: Buat Jembatan Tool Antigravity -> OpenCode V2 (`~/.config/opencode/AGENTS.md`)
Karena isi `SKILL.md` di `ai-agent-skills-universal` masih menyebut nama tool Antigravity CLI, buat/sinkronkan file **`~/.config/opencode/AGENTS.md`** berisi aturan pemetaan wajib untuk OpenCode V2:
- `read_file` (`filePath`) -> gunakan tool **`read`** (parameter `path`), atau tool **`skill`** (`{ "id": "<skill-id>" }`) untuk membaca `SKILL.md`.
- `write_to_file` / `replace_file_content` -> gunakan tool **`write`** / **`edit`** (parameter `path`).
- `bash` / `run_command` / `run_shell_command` -> gunakan tool **`shell`**.
- `task` -> gunakan tool **`subagent`** (parameter `agent`, `description`, `prompt`, `sessionID`).
- `ask_question` -> gunakan tool **`question`**.
- `mindmap-engine` / `context-mode` MCP -> panggil via `execute` Code Mode (`tools["mindmap-engine"]...`) atau tool MCP terdaftar.
- `explore` (subagent name) -> gunakan **`explorer`**.
Jalankan `grep` audit di `~/.config/opencode/commands/*.md` dan `~/.config/opencode/agents/*.md` untuk memastikan tidak ada sisa tool V1/Antigravity yang salah.

### FASE 5: Verifikasi Nyata & Smoke Test
1. Validasi JSON: `python3 -m json.tool ~/.config/opencode/opencode.json > /dev/null` dan cek `cli.json` & `service.json`.
2. Cek health layanan lokal sebelum smoke test: pastikan `127.0.0.1:20128` (`9router`) dan `127.0.0.1:2208` (`9remote`) aktif agar tidak salah diagnosis.
3. Restart `opencode service` jika sebelumnya berjalan, lalu verifikasi:
   - `opencode --version` menampilkan V2 terbaru.
   - `opencode debug config` (atau `opencode agent list` / `opencode mcp list`) berjalan dengan **0 config error**.
   - Smoke test `opencode run` singkat: model `9router/ag/gemini-4-hydrogen` merespons normal, `opus-distills` & skills di `~/.agents/skills/` auto-discover tanpa prompt izin manual, dan MCP `9remote`, `context-mode`, `mindmap-engine` terdeteksi.
4. Laporkan ringkasan jujur: versi sebelum & sesudah, lokasi binary tunggal di `$PATH`, diff perubahan `opencode.json` & `AGENTS.md`, status `opencode service` / `9router` / `9remote`, hasil smoke test, serta command siap pakai (`oc` & `opencode pair` / `remote-control`).
```
