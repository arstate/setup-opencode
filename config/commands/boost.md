---
description: Run Antigravity-style 3-phase multi-agent deep reasoning pipeline (/boost)
---
Jalankan **3-Phase Deep Reasoning Pipeline (`/boost`)** untuk menyelesaikan masalah ini secara tuntas:

Target: $ARGUMENTS

### Phase 1: Goal & Strategy Formulation
- Evaluasi apakah masalah butuh implementasi mendalam atau root-cause investigation.
- Identifikasi file terkait, kontrak data, dan risiko regresi.

### Phase 2: Iterative Execution & Challenge Rounds (WAJIB PARALEL)
- Spawn subagent `general` (untuk investigasi/implementasi kandidat solusi) dan `critic-challenger` (untuk mencari celah, race condition, dan edge-case) secara bersamaan menggunakan tool `subagent`.
- Jika `critic-challenger` menemukan celah `CRITICAL`/`HIGH`, lakukan perbaikan hingga tuntas.

### Phase 3: Independent Verification
- Spawn subagent `verifier` untuk menjalankan build, typecheck, test suite, atau smoke test nyata terhadap setiap requirement.
- Pastikan 100% PASS sebelum melaporkan ringkasan hasil akhir ke user.
