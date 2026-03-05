# Web Header Usage (Verasaha)

Bu doküman, `assets/exports/web/` altındaki header/lockup PNG’lerinin hangi durumda nasıl kullanılacağını gösterir.

## Temel yollar (sync sonrası)

Sync (ör. web projede `public/brand`) sonrası beklenen web header yolları:

- Full header (tagline’lı):
  - Light: `/brand/assets/exports/web/verasaha-header-light-1200x240.png`
  - Dark bg: `/brand/assets/exports/web/verasaha-header-darkbg-1200x240.png`
- No-tag (ikon + wordmark, tagline yok):
  - Light: `/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png`
  - Dark bg: `/brand/assets/exports/web/verasaha-header-notag-darkbg-1200x220.png`
- Wordmark only:
  - Light: `/brand/assets/exports/web/verasaha-wordmark-light-900x220.png`
  - Dark bg: `/brand/assets/exports/web/verasaha-wordmark-darkbg-900x220.png`

> Not: 2400x480 varyantları (`verasaha-header-light-2400x480.png`, `verasaha-header-darkbg-2400x480.png`) geniş ekranlar veya 2x density için kullanılabilir.

---

## HTML örnekleri (light / dark)

### Light tema header (landing / geniş navbar)

```html
<header class="vs-header vs-header--light">
  <img
    src="/brand/assets/exports/web/verasaha-header-light-1200x240.png"
    alt="Verasaha — Saha Operasyon Sistemi"
    class="vs-header__logo"
    loading="lazy"
  />
</header>
```

### Dark tema header (navy arka plan)

```html
<header class="vs-header vs-header--dark" style="background-color:#0B1220;">
  <img
    src="/brand/assets/exports/web/verasaha-header-darkbg-1200x240.png"
    alt="Verasaha — Saha Operasyon Sistemi"
    class="vs-header__logo"
    loading="lazy"
  />
</header>
```

### No-tagline varyantı (daha dar navbar)

```html
<header class="vs-header vs-header--compact">
  <img
    src="/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png"
    alt="Verasaha"
    class="vs-header__logo"
    loading="lazy"
  />
</header>
```

### Wordmark-only (çok dar alan / sticky)

```html
<div class="vs-logo-wordmark">
  <img
    src="/brand/assets/exports/web/verasaha-wordmark-light-900x220.png"
    alt="verasaha.com"
    class="vs-logo-wordmark__img"
    loading="lazy"
  />
</div>
```

---

## Dark mode seçimi (örnek yaklaşım)

Basit bir yaklaşım olarak, CSS sınıfı veya `prefers-color-scheme` üzerinden light/dark görsellere switch yapılabilir:

```html
<picture>
  <!-- Dark mode -->
  <source
    srcset="/brand/assets/exports/web/verasaha-header-darkbg-1200x240.png"
    media="(prefers-color-scheme: dark)"
  />
  <!-- Light mode -->
  <img
    src="/brand/assets/exports/web/verasaha-header-light-1200x240.png"
    alt="Verasaha"
    loading="lazy"
  />
</picture>
```

