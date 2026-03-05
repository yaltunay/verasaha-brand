# Angular Brand Setup (Verasaha)

Bu doküman, **Angular (panel + tenant)** projelerinde verasaha-brand içeriğini tüketmek için gereken adımları özetler.

## 1. Sync komutu

Brand repo kökünden:

```bash
node scripts/sync-angular.js /path/to/angular-app --clean
```

Bu komut, Angular projesinde şuraya kopyalar:

- `/path/to/angular-app/src/brand/`

İçerik:

- `src/brand/assets/**`
- `src/brand/site.webmanifest`
- `src/brand/verasaha.css`

---

## 2. angular.json assets ayarı

`angular.json` içinde ilgili build konfigürasyonuna aşağıdaki `assets` girdisini ekleyin:

```jsonc
{
  "glob": "**/*",
  "input": "src/brand",
  "output": "brand"
}
```

Böylece build çıktısında `/brand/...` altında servis edilir:

- `/brand/assets/...`
- `/brand/site.webmanifest`
- `/brand/verasaha.css`

> Not: Burada **`src/assets` değil, `src/brand`** kullanıyoruz; bu sayede `/brand` path’i net ve bağımsız kalıyor.

---

## 3. Header / logo kullanımı

### SVG lockup (no-tagline)

```html
<header class="vs-header">
  <img
    src="/brand/assets/svg/verasaha-lockup-horizontal-notag.svg"
    alt="Verasaha"
    class="vs-header__logo"
  />
</header>
```

### Web export PNG (no-tagline, light)

```html
<header class="vs-header vs-header--light">
  <img
    src="/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png"
    alt="Verasaha"
    class="vs-header__logo"
  />
</header>
```

---

## 4. index.html head entegrasyonu

`src/index.html` içinde:

```html
<link rel="manifest" href="/brand/site.webmanifest" />
<link rel="icon" type="image/png" sizes="32x32" href="/brand/assets/exports/favicon/favicon.png" />
<link rel="icon" type="image/x-icon" href="/brand/assets/exports/favicon/favicon.ico" />
```

---

## 5. Deploy doğrulama checklist

- [ ] Build sonrası dağıtımda `/brand/site.webmanifest` URL’si 200 dönüyor.
- [ ] `/brand/assets/svg/verasaha-lockup-horizontal-notag.svg` erişilebilir.
- [ ] `/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png` erişilebilir.
- [ ] `angular.json` içinde `input: "src/brand", output: "brand"` girişi doğru yerde (ilgili build target altında).

---

## Production Smoke Test (Must)

- `ng serve` veya production build + serve sonrası aşağıdaki URL’ler **200** dönmelidir:
  - `/brand/site.webmanifest`
  - `/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png`
  - `/brand/assets/exports/pwa/icon-192.png`

Eğer bu URL’ler 404 dönerse:

- Büyük olasılıkla `angular.json` içindeki assets entry eksiktir veya yanlış konumdadır:
  - `input: "src/brand"`, `output: "brand"` ayarını ilgili build target altında kontrol edin.
- Build cache temizleyip yeniden build edin:
  - `ng build --configuration production --output-hashing all` gibi bir clean build sonrasında tekrar test edin.

---

## 6. Özet

- Sync: `node scripts/sync-angular.js <angular_path> --clean`
- angular.json:
  - `input: "src/brand"`, `output: "brand"`
- Kullanım:
  - Header: `/brand/assets/svg/...` veya `/brand/assets/exports/web/...`
  - Manifest & favicon: `/brand/site.webmanifest`, `/brand/assets/exports/favicon/...`

