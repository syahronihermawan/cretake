# PRD — Cretake (Creatine Intake Tracker)

## 1. Problem & Goal

Orang yang rutin minum creatine sering lupa, dan tidak ada visibilitas konsistensi (streak) yang membuat mereka termotivasi untuk lanjut. App ini membantu lewat:
- Reminder harian
- Tracking streak (konsistensi harian)
- Offline-first — berfungsi penuh tanpa internet/akun

## 2. Target user

Diri sendiri / siapa pun yang rutin minum creatine dan butuh pengingat + motivasi konsistensi. Single-user, tanpa multi-akun.

## 3. MVP — in scope

| Fitur | Detail |
|---|---|
| Tandai minum hari ini | 1 tap, maksimal 1 centang per hari (walau minum >1x fisik, tetap 1 centang) — *direvisi di v0.2.0, lihat bagian 4* |
| Dosis per minum | Default 5g, bisa diganti di Settings. Dicatat saat tandai minum |
| Streak | Hitung hari berturut-turut yang tercentang. Lupa 1 hari → streak reset ke 0 |
| Riwayat | List tanggal yang sudah tercentang (urut terbaru dulu), tanpa kalender visual |
| Reminder | Local notification jam tetap (default), bisa on/off, jam bisa diubah di Settings |
| Theme | Dark/light, ikut system + manual override |
| Storage | Semua data lokal (AsyncStorage/SQLite) — tanpa akun, tanpa backend |

## 4. v0.2.0 — tambahan setelah MVP

| Fitur | Detail |
|---|---|
| Multi-dose per hari | Aturan "1 centang per hari" dicabut: tiap tap mencatat 1 dosis (berguna saat loading phase, mis. 4×5g). Home menampilkan total gram & jumlah dosis hari ini + undo dosis terakhir. Streak tetap dihitung per hari (hari dengan ≥1 dosis) |
| Backfill | Hari yang terlewat bisa diisi lewat week strip di Home, maksimal 2 hari ke belakang |
| Edit & hapus | Di Riwayat: tap untuk ubah dosis, long-press untuk hapus |
| Statistik | Tab baru: streak terpanjang, total hari & gram, heatmap kalender bulanan, grafik konsistensi mingguan. Ringkasan ringkas di Home |
| Riwayat | Dikelompokkan per bulan dengan ringkasan hari/gram per bulan |
| Export / Import | File JSON via share sheet; import = **replace** (bukan merge) dengan konfirmasi sebelum menimpa data |
| Multi-language | Indonesia & English, default ikut locale device (`expo-localization`), dictionary manual |
| Awal minggu | Bisa dipilih (Senin–Minggu), dipakai di week strip, kalender, dan statistik mingguan |
| Branding | Nama app **Cretake**, ikon scoop neon-lime di atas hitam, splash & ikon notifikasi menyesuaikan |

## 5. Out of scope — kandidat berikutnya

- Sync/backup ke cloud
- Multi-user / auth
- Reminder custom per hari (jam berbeda tiap hari)
- Push notification server-side
- ~~Statistik lanjutan~~, ~~kalender visual di riwayat~~ — selesai di v0.2.0

## 6. Core user flow

1. **First open**: onboarding singkat → set jam reminder (default fixed, bisa skip/pakai default) → set dosis gram per minum (opsional, bisa default) → masuk home.
2. **Home screen**: streak saat ini, tombol "Tambah dosis", total hari ini (+ undo), week strip (dengan backfill), dan ringkasan statistik.
3. **Tambah dosis**: tap tombol → tercatat (tanggal + dosis + waktu) → kalau ini dosis pertama hari itu, streak naik 1. Tap lagi menambah dosis berikutnya.
4. **Reminder**: jika jam reminder tercapai dan hari itu belum tandai minum → notifikasi lokal muncul.
5. **Riwayat**: semua dosis dikelompokkan per bulan, terbaru di atas; bisa diedit/dihapus.
6. **Statistik**: streak terpanjang, total, heatmap kalender, konsistensi mingguan.
7. **Settings**: reminder on/off + jam, dosis default, tema, bahasa, awal minggu, export/import, reset data.

## 7. Data model

```
Intake {
  date: string (YYYY-MM-DD, waktu lokal device)
  doseGrams: number
  takenAt: timestamp (unik per dosis — dipakai sebagai id untuk edit/hapus)
}
// Bisa ada beberapa Intake dengan date yang sama (multi-dose)

Streak & statistik (derived, bukan disimpan — dihitung dari daftar Intake)

Settings {
  reminderEnabled: boolean
  reminderTime: string (HH:mm)
  defaultDoseGrams: number (default: 5)
  theme: "system" | "light" | "dark"
  language: "system" | "id" | "en"
  weekStartsOn: "monday" | ... | "sunday" (default: "monday")
  onboardingCompleted: boolean
}
```

## 8. Keputusan & open questions

- ~~Guard double tap / tandai >1x per hari~~ — diganti multi-dose + undo dosis terakhir (v0.2.0).
- "Hari" ditentukan dari local device time (bukan UTC), tidak timezone-aware untuk MVP — disepakati.
- Import memakai strategi **replace** dengan konfirmasi; merge ditunda karena butuh aturan konflik per dosis.
- Strategi sync cloud (Supabase/Firebase/dll.) — masih terbuka, didiskusikan saat mulai dikerjakan.

## 9. Status

v0.2.0 — MVP (v0.1.0) plus semua item di bagian 4 sudah diimplementasikan dan diuji (unit test + manual di device, termasuk local release build). Sisa kandidat ada di bagian 5 dan Roadmap di [`README.md`](./README.md).
