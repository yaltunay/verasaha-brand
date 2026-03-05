# PWA Head Snippet (Verasaha Brand)

Manifest ve temel PWA ikonlarını HTML içinde kullanmak için örnek bir snippet:

```html
<head>
  <!-- ... diğer meta ve title ... -->

  <!-- Verasaha brand manifest -->
  <link rel="manifest" href="/brand/site.webmanifest">

  <!-- Temel favicon / icon fallbacks -->
  <link rel="icon" type="image/png" sizes="32x32" href="/brand/assets/exports/favicon/favicon.png">
  <link rel="icon" type="image/x-icon" href="/brand/assets/exports/favicon/favicon.ico">

  <!-- iOS touch icon -->
  <link rel="apple-touch-icon" href="/brand/assets/exports/ios/Icon-1024.png">
</head>
```

## PWA Install Notları

- **Chrome / Android**
  - Uygulama HTTPS üzerinden servis edilmeli.
  - `site.webmanifest` erişilebilir olmalı (`/brand/site.webmanifest`).
  - Manifest içindeki `icons` alanında 192x192 ve 512x512 ikonlar, ayrıca `maskable` ikonlar tanımlı olmalı.
  - Chrome, uygun gördüğünde “Add to Home Screen / Uygulamayı yükle” prompt’unu gösterecektir.

- **iOS (Safari, Add to Home Screen)**
  - Manifest desteklenmese de `apple-touch-icon` ve HTTPS üzerinden servis, “Ana Ekrana Ekle” deneyimini iyileştirir.
  - Kullanıcılar Safari menüsünden **Add to Home Screen** seçeneğini kullanarak PWA benzeri bir kısayol oluşturabilir.

