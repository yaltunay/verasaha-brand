# Flutter Brand Setup (Verasaha)

Bu doküman, **Flutter mobile** projelerinde verasaha-brand içeriğini ve launcher ikonlarını kullanmak için gereken adımları özetler.

## 1. Sync komutu

Brand repo kökünden:

```bash
node scripts/sync-flutter.js /path/to/flutter-app --clean
```

Bu komut, Flutter projesinde şuraya kopyalar:

- `/path/to/flutter-app/assets/brand/`

İçerik:

- `assets/brand/exports/**` (icon PNG’leri, favicon vb.)
- `assets/brand/svg/**`
- `assets/brand/verasaha.css` (isteğe bağlı; web/desktop için)
- `assets/brand/flutter/adaptive_foreground.png` (Flutter adaptive icon foreground)

---

## 2. pubspec.yaml assets ayarı

`pubspec.yaml` içinde:

```yaml
flutter:
  assets:
    - assets/brand/exports/
    - assets/brand/svg/
    - assets/brand/flutter/
```

Bu sayede brand ikon ve SVG’leri Flutter projesinde asset olarak kullanılabilir.

---

## 3. Launcher ikonları (flutter_launcher_icons)

1. Brand repo içindeki örnek konfigürasyonu Flutter projenize kopyalayın:

   - Kaynak: `verasaha-brand/examples/flutter/flutter_launcher_icons.yaml`
   - Hedef: `assets/brand/flutter_launcher_icons.yaml` (veya istediğiniz konum)

2. `flutter_launcher_icons` paketini dev dependency olarak ekleyin:

```bash
flutter pub add dev:flutter_launcher_icons
```

3. Launcher icon’ları üretin:

```bash
flutter pub run flutter_launcher_icons:main -f assets/brand/flutter_launcher_icons.yaml
```

Konfigürasyonda:

- `image_path: "assets/brand/exports/png/verasaha-icon-1024.png"`
- `adaptive_icon_background: "#0B1220"` (Dark Navy)
- `adaptive_icon_foreground: "assets/brand/flutter/adaptive_foreground.png"`

`adaptive_foreground.png`, sync-flutter script’i ile `verasaha-icon-master.svg` üzerinden 1024x1024, transparan bir foreground olarak üretilir.

---

## 4. Platform doğrulama notları

- **iOS**
  - Xcode’ta clean build alın.
  - Simulator / cihazda uygulamayı kaldırıp tekrar yükleyin; home screen ikonunun güncellendiğini doğrulayın.

- **Android**
  - Uygulamayı cihazdan/uninstall edip yeniden yükleyin.
  - Adaptive icon’un Dark Navy background ve Verasaha foreground ile beklenen şekilde göründüğünü doğrulayın.

---

## 5. Özet

- Sync: `node scripts/sync-flutter.js <flutter_path> --clean`
- `pubspec.yaml`:
  - `assets/brand/exports/`, `assets/brand/svg/`, `assets/brand/flutter/`
- Launcher icons:
  - `flutter pub add dev:flutter_launcher_icons`
  - `flutter pub run flutter_launcher_icons:main -f assets/brand/flutter_launcher_icons.yaml`
  - Adaptive background: **#0B1220**

---

## Must: Real Device Icon Verification

1. **Sync çalıştırın**:

```bash
node scripts/sync-flutter.js /path/to/flutter-app --clean
```

2. **pubspec.yaml** içinde assets bloklarının eklendiğini doğrulayın:

```yaml
flutter:
  assets:
    - assets/brand/exports/
    - assets/brand/svg/
    - assets/brand/flutter/
```

3. **Launcher icons** komutlarını çalıştırın:

```bash
flutter pub add dev:flutter_launcher_icons
flutter pub run flutter_launcher_icons:main -f assets/brand/flutter_launcher_icons.yaml
```

### Android cache checklist

- Uygulamayı cihazdan **kaldırın (uninstall)**.
- `flutter clean`
- `flutter pub get`
- Uygulamayı yeniden çalıştırın (run).
- Launcher’da ikonun güncellendiğini ve adaptive mask (daire/squircle vb.) içinde doğru gözüktüğünü kontrol edin.

### iOS cache checklist

- Xcode/Simulator’da uygulamayı silin.
- `flutter clean`
- Yeniden build/run yapın.
- Home Screen ikonunun yeni tasarımla güncellendiğini doğrulayın.

