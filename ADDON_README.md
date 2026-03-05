# Add-on Pack (Header + Adaptive + Maskable)

Bu paket yalnızca `verasaha-brand/` içine kopyalanmak için hazırlanmıştır.

## Nereye kopyalayacağım?
ZIP içeriğini `verasaha-brand/` repo root'una "merge" ederek kopyala.
Aynı path'ler altında yeni dosyalar oluşacak:

- `assets/exports/web/`  -> Header görselleri (light + dark background)
- `assets/exports/pwa/`  -> Maskable iconlar
- `assets/exports/android/adaptive/` -> Android adaptive icon dosyaları + res/ xml
- `assets/exports/ios/AppIcon.appiconset/` -> iOS Asset Catalog (Xcode import)

## Projede nasıl kullanacağım?
Projeye sync sonrası yollar:
- Header (light): `/brand/assets/exports/web/verasaha-header-light-1200x240.png`
- Header (dark bg): `/brand/assets/exports/web/verasaha-header-darkbg-1200x240.png`

PWA manifest için:
- `maskable-192.png`, `maskable-512.png` dosyalarını kullanıp manifestte purpose="any maskable" ekle.

Android için:
- `android/adaptive/res/` altındaki dosyaları Android projenin `app/src/main/res/` altına kopyala.
- `android/adaptive/*dpi/` altındaki foreground/background png'leri ilgili `mipmap-*dpi/` klasörlerine koy.

iOS için:
- `AppIcon.appiconset` klasörünü Xcode'da Assets.xcassets içine sürükle-bırak.
