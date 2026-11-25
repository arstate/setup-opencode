---
description: Launch Antigravity-style 2-phase collaborative multi-agent teamwork (/teamwork)
---
Jalankan **2-Phase Teamwork Workflow (`/teamwork`)** untuk proyek jangka panjang ini:

Goal: $ARGUMENTS

### Phase 1: Scoping Interview & Brief (Specify What, Not How)
- Ajukan pertanyaan klarifikasi singkat (scope, requirement utama, cara verifikasi objektif, acceptance criteria, dan target direktori kerja).
- Susun **Project Brief & Milestone Plan** yang ringkas.
- **WAJIB BERHENTI & TUNGGU APPROVAL USER** sebelum menulis kode atau memodifikasi file apa pun.

### Phase 2: Autonomous Milestone Execution (Setelah User ACC)
- Orkestrasi subagent secara paralel per milestone menggunakan tool `subagent`:
  - `explorer` untuk pemetaan codebase
  - `general` untuk implementasi paralel
  - `critic-challenger` & `security-auditor` untuk audit kualitas dan keamanan
  - `verifier` sebagai gate akhir setiap milestone (build, test, acceptance check).
