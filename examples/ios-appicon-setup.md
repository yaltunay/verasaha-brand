# iOS AppIcon.appiconset Setup (Verasaha)

Bu doküman, **verasaha-brand** deposundaki iOS AppIcon setini Xcode projenize eklemek için copy/paste odaklı talimatlar içerir.

> Beklenen brand yolları:
>
> - `assets/exports/ios/AppIcon.appiconset/Contents.json`
> - `assets/exports/ios/AppIcon.appiconset/Icon-1024.png` (ve diğer boyutlar)
>
> Şu anda brand repo’da yalnızca `Contents.json` mevcut olabilir; eksik PNG boyutları tasarım/export veya build süreciyle tamamlanmalıdır. Bu doküman, **AppIcon.appiconset klasörü hazır olduğunda** nasıl projeye ekleneceğini anlatır.

---

## A) AppIcon.appiconset’i Xcode Assets.xcassets içine ekleme

1. Finder’da brand repo içindeki AppIcon setini bulun:

   - `.../verasaha-brand/assets/exports/ios/AppIcon.appiconset`

2. Xcode projenizi açın ve `Assets.xcassets` klasörünü seçin.

3. Finder’dan `AppIcon.appiconset` klasörünü **sürükleyip** Xcode’daki `Assets.xcassets` üzerine bırakın.

4. Açılan diyalogda:

   - **Copy items if needed** kutusunu işaretleyin.
   - Hedef target(lar) için uygun **Target Membership** seçeneklerini işaretleyin.

5. Ekledikten sonra `Assets.xcassets` içinde `AppIcon` isimli bir icon set görmelisiniz (gerekirse ismini `AppIcon` olarak güncelleyin).

---

## B) Build ayarları (App Icon Source)

Xcode’da:

1. Proje target’ınızı seçin.
2. **General** sekmesine gidin.
3. **App Icons and Launch Images** / **App Icons Source** alanında:

   - **App Icons Source = AppIcon** (veya AppIcon setinizin adı) olarak ayarlandığından emin olun.

Eğer farklı bir isim kullanıyorsanız, `AppIcon.appiconset` klasör adını ve App Icons Source değerini uyumlu hale getirin.

---

## C) Doğrulama checklist

- [ ] `Assets.xcassets` içinde `AppIcon.appiconset` görünüyor.
- [ ] `AppIcon.appiconset/Contents.json` içindeki slotların hepsinde uygun boyutlarda PNG dosyaları var.
- [ ] Xcode **General → App Icons Source** alanında doğru set seçili.
- [ ] Simulator veya gerçek cihazda uygulamayı çalıştırdığınızda:
  - [ ] Home screen’de ikon beklediğiniz gibi görünüyor.
- [ ] App Store / 1024x1024 ikon:
  - [ ] `AppIcon.appiconset` içinde 1024x1024 ikon (örn. `Icon-1024.png`) tanımlı ve Contents.json’da referanslı.

---

## Sync sonrası notu (Web vs iOS native)

- Web projeleri için brand sync (`scripts/sync-brand.js`) tipik olarak `public/brand` altına kopyalama yapar.
- **iOS native projelerde** `public/brand` konsepti yoktur; AppIcon seti **Xcode Assets.xcassets içine manuel import** edilir.
- Özet:
  - **Web/PWA**: sync ile `public/brand` altına otomatize kopyalama.
  - **iOS native**: `assets/exports/ios/AppIcon.appiconset` klasörünü Finder → Xcode `Assets.xcassets` içine sürükle/bırak.

