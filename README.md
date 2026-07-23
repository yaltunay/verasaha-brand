# verasaha-brand (Central Brand Repository)

Bu repo **Verasaha** için tek “source of truth” brand deposudur.

## Komutlar
```bash
npm i
npm run build:tokens
npm run verify:tokens
npm run verify
npm run build:meta
npm run build:icons
npm run build:web
node scripts/sync-brand.js /path/to/project --clean
npm run package:release
```

## UI Standards Contract (semantic components)

**Canonical document:** [`config/UI_STANDARDS_CONTRACT.md`](config/UI_STANDARDS_CONTRACT.md)  
**Machine-readable companion:** [`config/ui-component-contract.json`](config/ui-component-contract.json)

`verasaha-brand` owns VeraSaha visual foundations **and** reusable UI semantic decisions (button hierarchy, close actions, form chrome, checkbox, modal/panel, notifications). App, Landing, and Mobile are consumers.

```bash
npm run verify:ui-contract   # UI standards document + companion JSON
npm run verify               # secrets + UI contract
```

## Design Tokens (Material 3)

Tek yetkili token kaynağı: `config/design-tokens.json`

```bash
npm run build:tokens    # CSS + Flutter + Tailwind export üret
npm run verify:tokens   # Üretilmiş artefakt smoke check
```

Üretilen çıktılar:

- `assets/verasaha.css` — `:root` / `[data-theme="dark"]` CSS değişkenleri
- `exports/flutter/verasaha_tokens.dart` — Flutter sabitleri
- `exports/tailwind/vs-preset.js` — Tailwind preset bridge

Ayrıntılı sözleşme: `config/TOKEN_CONTRACT.md`

**Kararlar:** İlk production **Light Theme**; dark token'lar dark-ready; legacy `--vs-*` alias'lar geçiş süresince korunur; consumer migration ayrı task'larda yapılır.

## Sync sonrası yollar
- Light header: `/brand/assets/svg/verasaha-lockup-horizontal.svg`
- Dark header:  `/brand/assets/svg/verasaha-lockup-horizontal-dark.svg`
- Icon:         `/brand/assets/svg/verasaha-icon-master.svg`
- CSS tokens:   `/brand/verasaha.css`

## PWA / Maskable Icons

`npm run build:icons` ve `node scripts/sync-brand.js` sonrası PWA ile ilgili yollar:

- Manifest: `/brand/site.webmanifest`
- PWA icon (192): `/brand/assets/exports/pwa/icon-192.png`
- PWA icon (512): `/brand/assets/exports/pwa/icon-512.png`
- Maskable icon (192): `/brand/assets/exports/pwa/maskable-192.png`
- Maskable icon (512): `/brand/assets/exports/pwa/maskable-512.png`

## Mobile Icons (Android / iOS)

Mobil native projeler için ikonlar **sync ile public/brand altına değil**, ilgili native proje içine kopyalanarak kullanılır:

- **Android adaptive icon** kurulumu için:
  - `examples/android-adaptive-setup.md`
- **iOS AppIcon.appiconset** kurulumu için:
  - `examples/ios-appicon-setup.md`

Kısa özet:

- **Web / PWA**: `scripts/sync-brand.js` → `public/brand` altına kopyalar ve manifest/icon path’leri oradan servis edilir.
- **Mobile native (Android / iOS)**: `assets/exports/android/...` ve `assets/exports/ios/...` içeriği ilgili projedeki `res/` ve `Assets.xcassets/` içine **manuel olarak** import edilir.

## Head snippet
`examples/head-snippet.html`

## Web Header Assets

`npm run build:web` ve `scripts/sync-brand.js` sonrası tipik web header yolları:

- Full header (landing / geniş top nav):
  - `/brand/assets/exports/web/verasaha-header-light-1200x240.png`
- No-tag header (normal navbar):
  - `/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png`
- Wordmark-only (çok dar alan / sticky header):
  - `/brand/assets/exports/web/verasaha-wordmark-light-900x220.png`

Kullanım rehberi ve örnek HTML için:

- `examples/header-usage.md`

## Framework Integrations

- **Next.js (landing)**
  - Sync: `node scripts/sync-nextjs.js /path/to/next-app --clean`
  - Beklenen path’ler:
    - `/brand/assets/...`
    - `/brand/site.webmanifest`
    - `/brand/verasaha.css`
  - Ayrıntılı kurulum: `examples/nextjs-setup.md`

- **Angular (panel + tenant)**
  - Sync: `node scripts/sync-angular.js /path/to/angular-app --clean`
  - `angular.json` assets girdisi:
    - `input: "src/brand"`, `output: "brand"`
  - Ayrıntılı kurulum: `examples/angular-setup.md`

- **Flutter (mobile)**
  - Sync: `node scripts/sync-flutter.js /path/to/flutter-app --clean`
  - Beklenen path’ler:
    - `assets/brand/exports/`, `assets/brand/svg/`, `assets/brand/flutter/`
    - `lib/core/theme/verasaha_tokens.dart` (sync otomatik kopyalar; Dart import)
  - Launcher icons için `flutter_launcher_icons` kullanımı:
    - Örnek config: `examples/flutter/flutter_launcher_icons.yaml`
  - Ayrıntılı kurulum: `examples/flutter-setup.md`

## Brand Meta

- Otomatik meta dosyaları:
  - `config/brand.meta.json`
  - `assets/brand.meta.js`
- `npm run build:meta` veya `npm run package:release` sırasında üretilir; içerik:
  - `name`, `version` (package.json’dan)
  - `commit` (varsa `git rev-parse --short HEAD`, yoksa `"unknown"`)
  - `builtAt` (ISO timestamp)
- Hızlı kontrol:
  - Tarayıcı console’unda: `window.__VERASAHA_BRAND__`

## Release Package

- `npm run package:release` komutu:
  - Önce sırasıyla:
    - `npm run verify`
    - `npm run build:icons`
    - `npm run build:web`
  - Ardından `dist/verasaha-brand-release.zip` dosyasını üretir.
- Bu zip, **brand deposunu başka ortama taşımak veya arşivlemek** için tek paket halinde kullanılabilir.

## Prod Smoke Tests

- **Next.js / landing**
  - `/brand/site.webmanifest` → 200
- **Angular / panel & tenant**
  - `/brand/site.webmanifest` → 200


