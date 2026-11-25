---
description: Check or toggle OpenCode Remote Control (Tailscale Funnel & OpenCode service)
---
Kelola **Remote Control** OpenCode untuk argumen: `$ARGUMENTS` (default: `status`).

Jalankan perintah shell sesuai permintaan user:
- Jika kosong atau `status`: cek `opencode service status` dan `tailscale funnel status` (tampilkan URL HTTPS publik permanennya jika aktif).
- Jika `on` atau `start`: pastikan `opencode service start` berjalan, lalu aktifkan `sudo tailscale funnel --bg 49374` (atau `tailscale funnel --bg 49374` jika operator sudah diizinkan) dan tampilkan URL HTTPS permanennya.
- Jika `off` atau `stop`: jalankan `tailscale funnel --https=443 off` untuk menutup akses publik sambil tetap membiarkan `opencode service` berjalan lokal.
- Jika `pair`: jalankan `opencode pair --remote --yes` sebagai fallback OpenTunnel.
