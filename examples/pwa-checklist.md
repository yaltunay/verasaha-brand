# PWA / Lighthouse Checklist (Verasaha)

Bu dosya, Verasaha için temel PWA ve Lighthouse kontrolleri için kısa bir kontrol listesi sunar.

## Manifest ve ikonlar

- [ ] `https://<host>/brand/site.webmanifest` **HTTPS** üzerinden erişilebilir.
- [ ] Manifest geçerli JSON formatında (JSON parse edilebiliyor).
- [ ] `icons` alanında aşağıdaki yollar tanımlı:
  - [ ] `/brand/assets/exports/pwa/icon-192.png` (192x192, `purpose: "any"`)
  - [ ] `/brand/assets/exports/pwa/icon-512.png` (512x512, `purpose: "any"`)
  - [ ] `/brand/assets/exports/pwa/maskable-192.png` (192x192, `purpose: "maskable"`)
  - [ ] `/brand/assets/exports/pwa/maskable-512.png` (512x512, `purpose: "maskable"`)
- [ ] `theme_color` ve `background_color` değerleri UI tasarımıyla uyumlu (navy + light bg).

## Lighthouse PWA kriterleri (özet)

- [ ] Manifest dosyası bulunabiliyor (Lighthouse “Web app manifest” uyarısı yok).
- [ ] Manifestte en az bir **192x192** ve bir **512x512** icon var.
- [ ] Sayfa HTTPS ile servis ediliyor.
- [ ] Sayfa `start_url` veya root URL'den erişilebilir.
- [ ] (Önerilen) Bir service worker kayıtlı:
  - [ ] Offline fallback sayfası veya temel cache stratejisi.
  - [ ] Kritik hatalara yol açmadan devre dışı bırakılabilir.

> Not: Service worker Lighthouse PWA puanı için genelde gereklidir, ancak Verasaha mimarisinde zorunlu değildir. İlk aşamada yalnızca manifest + ikon + HTTPS ile başlanabilir, service worker sonradan eklenebilir.


