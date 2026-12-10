import { Language } from "@/lib/i18n";

/**
 * Translation dictionary. `{param}` placeholders are substituted by
 * `useTranslation()`'s `t(key, params)` — see `src/hooks/use-translation.ts`.
 */
export const translations = {
  id: {
    appName: "Cretake",

    "common.cancel": "Batal",
    "common.delete": "Hapus",
    "common.save": "Simpan",

    "home.title": "Beranda",
    "home.streakDays": "hari berturut-turut",
    "home.addDose": "Tambah dosis",
    "home.todaySummary": "{grams}g hari ini • {count}x",
    "home.noDoseToday": "Belum ada dosis hari ini",
    "home.undoLastDose": "Batalkan dosis terakhir",
    "home.thisWeek": "Minggu ini",
    "home.history": "Riwayat",
    "home.backfillHint":
      "Lupa menandai kemarin atau 2 hari lalu? Ketuk tanggalnya buat tambah dosis. Salah tap? Koreksi di Riwayat.",
    "home.weeklyConsistency": "Konsisten {taken} dari {total} hari minggu ini",
    "home.stats": "Statistik",
    "home.longestStreakDays": "Streak terpanjang (hari)",

    "history.title": "Riwayat",
    "history.hint": "Tahan salah satu baris untuk menghapus",
    "history.empty": "Belum ada riwayat.",
    "history.sectionSummary": "{days} hari • {grams}g",
    "history.deleteTitle": "Hapus catatan?",
    "history.deleteMessage": "Hapus catatan minum {dose}g tanggal {date}?",
    "history.editDoseTitle": "Edit dosis",

    "settings.title": "Settings",
    "settings.reminderSection": "Reminder",
    "settings.reminderActive": "Reminder aktif",
    "settings.reminderTime": "Jam reminder",
    "settings.doseSection": "Dosis",
    "settings.dosePerIntake": "Dosis per minum (gram)",
    "settings.displaySection": "Tampilan",
    "settings.theme": "Tema",
    "settings.language": "Bahasa",
    "settings.weekStart": "Awal minggu",
    "settings.dataSection": "Data",
    "settings.exportData": "Export data",
    "settings.exportAction": "Share",
    "settings.importData": "Import data",
    "settings.importAction": "Pilih file",
    "settings.resetData": "Hapus semua data",
    "settings.aboutSection": "About",
    "settings.version": "Versi",
    "settings.madeBy": "Dibuat oleh",
    "settings.notifDeniedTitle": "Izin notifikasi ditolak",
    "settings.notifDeniedMessage":
      "Nyalakan izin notifikasi untuk app ini di pengaturan device untuk memakai reminder.",
    "settings.exportErrorTitle": "Gagal export",
    "settings.exportErrorMessage": "Terjadi kesalahan saat menyiapkan file export.",
    "settings.importConfirmTitle": "Timpa data yang ada?",
    "settings.importConfirmMessage":
      "File ini berisi {importCount} hari data. Proses ini akan menimpa {currentCount} hari data yang sudah ada di device ini. Tindakan ini tidak bisa dibatalkan.",
    "settings.importConfirmAction": "Timpa",
    "settings.importErrorTitle": "Gagal impor",
    "settings.importErrorFallback": "File tidak bisa dibaca.",
    "settings.resetConfirmTitle": "Hapus semua data?",
    "settings.resetConfirmMessage":
      "Semua riwayat dan pengaturan akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.",
    "settings.resetConfirmAction": "Hapus semua",

    "backup.invalidJson": "File bukan JSON yang valid.",
    "backup.unrecognizedFormat": "Format file tidak dikenali — pastikan ini hasil export dari app ini.",
    "backup.invalidEntry": "Data tidak valid pada entri ke-{index}.",

    "onboarding.welcome": "Selamat datang 👋",
    "onboarding.intro":
      "Yuk atur reminder dan dosis minum creatine kamu. Semua ini bisa diubah lagi nanti di Settings.",
    "onboarding.enableReminder": "Aktifkan reminder",
    "onboarding.notifDeniedMessage":
      "Kamu bisa aktifkan reminder nanti dari Settings setelah menyalakan izin notifikasi.",
    "onboarding.start": "Mulai",

    "stats.title": "Statistik",
    "stats.totalDaysLogged": "Total tercatat (hari)",
    "stats.totalGrams": "Total gram",
    "stats.weeklyConsistencyTitle": "Konsistensi mingguan",
    "stats.weeksRecent": "{count} minggu terakhir",

    "theme.system": "System",
    "theme.light": "Light",
    "theme.dark": "Dark",

    "weekday.monday": "Senin",
    "weekday.tuesday": "Selasa",
    "weekday.wednesday": "Rabu",
    "weekday.thursday": "Kamis",
    "weekday.friday": "Jumat",
    "weekday.saturday": "Sabtu",
    "weekday.sunday": "Minggu",

    "notification.title": "Waktunya minum creatine",
    "notification.body": "Jangan lupa tandai di app setelah minum.",
  },
  en: {
    appName: "Cretake",

    "common.cancel": "Cancel",
    "common.delete": "Delete",
    "common.save": "Save",

    "home.title": "Home",
    "home.streakDays": "day streak",
    "home.addDose": "Add dose",
    "home.todaySummary": "{grams}g today • {count}x",
    "home.noDoseToday": "No dose logged today",
    "home.undoLastDose": "Undo last dose",
    "home.thisWeek": "This week",
    "home.history": "History",
    "home.backfillHint":
      "Forgot to log yesterday or the day before? Tap the date above to add a dose. Made a mistake? Fix it in History.",
    "home.weeklyConsistency": "Consistent {taken} of {total} days this week",
    "home.stats": "Statistics",
    "home.longestStreakDays": "Longest streak (days)",

    "history.title": "History",
    "history.hint": "Hold a row to delete it",
    "history.empty": "No history yet.",
    "history.sectionSummary": "{days} days • {grams}g",
    "history.deleteTitle": "Delete entry?",
    "history.deleteMessage": "Delete the {dose}g entry on {date}?",
    "history.editDoseTitle": "Edit dose",

    "settings.title": "Settings",
    "settings.reminderSection": "Reminder",
    "settings.reminderActive": "Reminder enabled",
    "settings.reminderTime": "Reminder time",
    "settings.doseSection": "Dose",
    "settings.dosePerIntake": "Dose per intake (grams)",
    "settings.displaySection": "Display",
    "settings.theme": "Theme",
    "settings.language": "Language",
    "settings.weekStart": "Week starts on",
    "settings.dataSection": "Data",
    "settings.exportData": "Export data",
    "settings.exportAction": "Share",
    "settings.importData": "Import data",
    "settings.importAction": "Pick file",
    "settings.resetData": "Delete all data",
    "settings.aboutSection": "About",
    "settings.version": "Version",
    "settings.madeBy": "Made by",
    "settings.notifDeniedTitle": "Notification permission denied",
    "settings.notifDeniedMessage":
      "Enable notification permission for this app in device settings to use reminders.",
    "settings.exportErrorTitle": "Export failed",
    "settings.exportErrorMessage": "Something went wrong while preparing the export file.",
    "settings.importConfirmTitle": "Overwrite existing data?",
    "settings.importConfirmMessage":
      "This file contains {importCount} days of data. This will overwrite {currentCount} days of data already on this device. This can't be undone.",
    "settings.importConfirmAction": "Overwrite",
    "settings.importErrorTitle": "Import failed",
    "settings.importErrorFallback": "The file couldn't be read.",
    "settings.resetConfirmTitle": "Delete all data?",
    "settings.resetConfirmMessage":
      "All history and settings will be permanently deleted. This can't be undone.",
    "settings.resetConfirmAction": "Delete everything",

    "backup.invalidJson": "The file is not valid JSON.",
    "backup.unrecognizedFormat": "Unrecognized file format — make sure this is an export from this app.",
    "backup.invalidEntry": "Invalid data at entry {index}.",

    "onboarding.welcome": "Welcome 👋",
    "onboarding.intro":
      "Let's set up your creatine reminder and dose. You can change all of this later in Settings.",
    "onboarding.enableReminder": "Enable reminder",
    "onboarding.notifDeniedMessage":
      "You can turn on reminders later from Settings after enabling notification permission.",
    "onboarding.start": "Get started",

    "stats.title": "Statistics",
    "stats.totalDaysLogged": "Total logged (days)",
    "stats.totalGrams": "Total grams",
    "stats.weeklyConsistencyTitle": "Weekly consistency",
    "stats.weeksRecent": "last {count} weeks",

    "theme.system": "System",
    "theme.light": "Light",
    "theme.dark": "Dark",

    "weekday.monday": "Monday",
    "weekday.tuesday": "Tuesday",
    "weekday.wednesday": "Wednesday",
    "weekday.thursday": "Thursday",
    "weekday.friday": "Friday",
    "weekday.saturday": "Saturday",
    "weekday.sunday": "Sunday",

    "notification.title": "Time for your creatine",
    "notification.body": "Don't forget to log it in the app after you take it.",
  },
} satisfies Record<Language, Record<string, string>>;

export type TranslationKey = keyof (typeof translations)["id"];
