# PRD — Creatine Intake Tracker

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
| Tandai minum hari ini | 1 tap, maksimal 1 centang per hari (walau minum >1x fisik, tetap 1 centang) |
| Dosis per minum | Default 5g, bisa diganti di Settings. Dicatat saat tandai minum |
| Streak | Hitung hari berturut-turut yang tercentang. Lupa 1 hari → streak reset ke 0 |
| Riwayat | List tanggal yang sudah tercentang (urut terbaru dulu), tanpa kalender visual |
| Reminder | Local notification jam tetap (default), bisa on/off, jam bisa diubah di Settings |
| Theme | Dark/light, ikut system + manual override |
| Storage | Semua data lokal (AsyncStorage/SQLite) — tanpa akun, tanpa backend |

## 4. Out of scope (MVP) — ditunda ke v2+

- Sync/backup ke cloud
- Multi-user / auth
- Reminder custom per hari (jam berbeda tiap hari)
- Statistik lanjutan (grafik mingguan/bulanan, total gram terkumpul, dsb.)
- Kalender visual di riwayat
- Push notification server-side

## 5. Core user flow

1. **First open**: onboarding singkat → set jam reminder (default fixed, bisa skip/pakai default) → set dosis gram per minum (opsional, bisa default) → masuk home.
2. **Home screen**: tombol besar "Tandai minum hari ini" (disabled/berubah state kalau sudah ditandai), tampilan streak saat ini, mungkin riwayat singkat di bawah.
3. **Tandai minum**: tap tombol → tercatat (tanggal + dosis) → streak naik 1 → tombol berubah jadi state "sudah minum".
4. **Reminder**: jika jam reminder tercapai dan hari itu belum tandai minum → notifikasi lokal muncul.
5. **Riwayat**: screen/list terpisah menampilkan semua tanggal yang sudah tercentang, terbaru di atas.
6. **Settings**: toggle reminder on/off, ubah jam reminder, ubah dosis default, toggle tema.

## 6. Data model (kasar, untuk didiskusikan lagi saat implementasi)

```
Intake {
  date: string (YYYY-MM-DD)
  doseGrams: number
  takenAt: timestamp
}

Streak (derived, bukan disimpan terpisah — dihitung dari daftar Intake)

Settings {
  reminderEnabled: boolean
  reminderTime: string (HH:mm)
  defaultDoseGrams: number (default: 5)
  theme: "system" | "light" | "dark"
}
```

## 7. Open questions untuk nanti (bukan blocker MVP)

- Kalau user tandai minum lebih dari sekali per hari secara tidak sengaja (double tap) — perlu guard di level UI/state.
- "Hari" ditentukan dari local device time (bukan UTC), tidak timezone-aware untuk MVP — disepakati.
- Strategi sync (Supabase/Firebase/manual export) — didiskusikan saat mulai v2.

## 8. Status

MVP selesai (v0.1.0) — semua item di bagian 3 sudah diimplementasikan dan diuji (unit test + manual di emulator/device, termasuk local release build). Item di bagian 4 tetap jadi kandidat v2+; lihat Roadmap di [`README.md`](./README.md) untuk daftar dan statusnya saat ini.
