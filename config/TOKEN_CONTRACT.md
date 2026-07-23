# VeraSaha Design Token Contract

VeraSaha Standard Material 3 Theme için merkezi token sözleşmesi.

Semantik UI kararları (buton hiyerarşisi, close, form, checkbox, modal, notification) bu dosyada değil; kanonik belge: [`UI_STANDARDS_CONTRACT.md`](./UI_STANDARDS_CONTRACT.md).

## Source of truth

| Dosya | Rol |
|-------|-----|
| `config/design-tokens.json` | **Tek yetkili token kaynağı** — ref palette, sys.color (light/dark), shape, space, type, legacy alias tanımları |
| `config/UI_STANDARDS_CONTRACT.md` | **Tek yetkili UI semantik sözleşmesi** — consumer mapping ve exception kuralları |
| `config/ui-component-contract.json` | UI sözleşmesinin makine-doğrulanabilir özeti |
| `config/brand.tokens.json` | Deprecated — geriye dönük referans |
| `config/brand.colors.json` | Deprecated — `ref.palette` içine birleştirildi |

**Elle düzenlenmemesi gereken üretilmiş dosyalar:**

- `assets/verasaha.css`
- `exports/flutter/verasaha_tokens.dart`
- `exports/tailwind/vs-preset.js`
- `exports/tailwind/verasaha-tailwind-tokens.json`

Değişiklik yapmak için `config/design-tokens.json` düzenleyin ve:

```bash
npm run build:tokens
npm run verify:tokens
```

## Generated outputs

| Çıktı | Tüketici (ileriki görevler) |
|-------|------------------------------|
| `assets/verasaha.css` | App, Landing (CSS import) |
| `exports/flutter/verasaha_tokens.dart` | Mobile (`ThemeData` / `ColorScheme` wiring sonraki görev) |
| `exports/tailwind/vs-preset.js` | Landing Tailwind preset extend |
| `exports/tailwind/verasaha-tailwind-tokens.json` | Tailwind / dokümantasyon referansı |

Sync script'leri üretilmiş artefaktları consumer projelere kopyalar; consumer migration bu task kapsamında değildir.

## Semantic naming

Material 3 uyumlu sistem renkleri:

- `--vs-sys-color-primary`, `--vs-sys-color-on-primary`
- `--vs-sys-color-primary-container`, `--vs-sys-color-on-primary-container`
- `--vs-sys-color-secondary`, `--vs-sys-color-surface`, `--vs-sys-color-surface-container`
- `--vs-sys-color-on-surface`, `--vs-sys-color-on-surface-variant`
- `--vs-sys-color-outline`, `--vs-sys-color-outline-variant`
- `--vs-sys-color-error`, `--vs-sys-color-on-error`, `--vs-sys-color-error-container`, `--vs-sys-color-on-error-container`
- Status: `--vs-sys-color-success`, `--vs-sys-color-warning`, `--vs-sys-color-info` (+ on/container çiftleri)

Shape / space / type:

- `--vs-sys-shape-corner-*`
- `--vs-sys-space-*`
- `--vs-sys-type-*`

## Legacy alias policy

Geçiş süresince primitive alias'lar korunur:

- `--vs-blue`, `--vs-green`, `--vs-dark`, `--vs-slate`, `--vs-bg`, `--vs-grad`

**Önemli:** Eski `--vs-dark` hem metin hem arka plan anlamında aşırı yüklüydü. Light Theme'de `--vs-dark` artık **`on-surface` metin rengi** (`#0A2239`); Dark Theme'de **`on-surface` açık metin** (`#E6EEF7`). Yeni kod `--vs-sys-color-on-surface` kullanmalı.

## Theme decisions

| Karar | Değer |
|-------|-------|
| İlk production tema | **VeraSaha Standard Material 3 — Light Theme** |
| Dark token'lar | **Dark-ready** (CSS + Dart export mevcut; final polish sonraki faz) |
| App / Landing production | Light-only başlangıç; dark CSS hazır |
| Mobile Light/Dark seçici | **Sonraki consumer görev** — bu task yalnızca export üretir |

## Consumer migration order (sonraki task'lar)

1. **3B-1** Landing shell (Navbar, Hero, cards, footer) — `verasaha.css` + Tailwind preset
2. **3B-2** App login + shell
3. **3B-3** App dashboard
4. **3B-4** Mobile auth + home — `verasaha_tokens.dart` → `ThemeData`
5. **3B-5** Status/chip semantic token'ları meeting listelerinde
6. **3B-6** Mobile meeting list görsel hizalama

## Sync

```bash
npm run build:tokens
node scripts/sync-nextjs.js /path/to/landing --clean
node scripts/sync-angular.js /path/to/app --clean
node scripts/sync-flutter.js /path/to/mobile --clean
```

Sync, `assets/verasaha.css` ve `exports/**` dahil güncel üretilmiş dosyaları kopyalar.
