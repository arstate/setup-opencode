# setup-opencode

Konfigurasi siap pakai untuk **OpenCode V2** lengkap dengan:
- **Skills Bridge (`config/AGENTS.md`)** untuk ekosistem `arstate/ai-agent-skills-universal` (`opus-distills`, `websearch`, `context-mode`, `mindmap-engine`).
- **Custom Subagents (`config/agents/`):** `critic-challenger`, `verifier`.
- **Slash Commands (`config/commands/`):** `/boost`, `/teamwork`, `/swarm`, `/remote-control`, `/websearch`, `/debug`, `/design`, `/qa`.
- **Systemd User Unit (`systemd/opencode-service.service`)** untuk auto-start background service OpenCode (`127.0.0.1:49374`).
- **Template `config/opencode.example.json`** (1M context window + 64K output untuk `ag/gemini-4-hydrogen`, MCP `context-mode` & `mindmap-engine`, `9router` & `9remote`).

## Cara Pakai di Laptop Baru

1. Buka [`PROMPT_SETUP_OPENCODE_LAPTOP_BARU.md`](./PROMPT_SETUP_OPENCODE_LAPTOP_BARU.md).
2. Copy-paste isi prompt tersebut ke AI Agent di laptop baru.
3. AI Agent akan menanyakan password & hostname Tailscale pilihanmu, lalu men-setup seluruh OpenCode V2, skills, MCP, slash commands, dan Tailscale Funnel HTTPS permanen secara otomatis.
