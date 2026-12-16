# VM walk-through, 2026-12-16 (UTC)

Awai OS (Android 17 Cuttlefish, aosp_cf_x86_64_only_phone) on gad, 1920×1080. The debug APK was installed in a throwaway user with synthetic sample data only; afterwards the VM was switched back to user 0, the user was removed and the APKs were deleted. Driven by `test/vm/walk.mts` with `test/vm/shashin.walk.json` (real `adb shell input tap` taps; WebView DevTools only to find positions and type text). `walk.log` lists every step.

- `01-photos-empty.png`
- `02-photos-by-day.png`
- `03-photo-view.png`
- `04-photo-rotated.png`
- `05-share-consent.png`
- `06-albums.png`
- `07-album.png`
- `08-people.png`
- `09-library.png`
- `10-opened-from-drive.png`
