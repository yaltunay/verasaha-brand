# Android Adaptive Icon Setup (Verasaha)

Bu doküman, **verasaha-brand** deposundaki Android adaptive icon kaynaklarını, native Android projesine manuel olarak kopyalamak için copy/paste odaklı talimatlar içerir.

> Not: `verasaha-brand` içinde beklenen adaptive dosya yolları:
>
> - `assets/exports/android/adaptive/res/mipmap-anydpi-v26/ic_launcher.xml`
> - `assets/exports/android/adaptive/res/mipmap-anydpi-v26/ic_launcher_round.xml`
> - `assets/exports/android/adaptive/res/values/colors.xml`
> - `assets/exports/android/adaptive/<density>/ic_launcher_foreground.png`
> - `assets/exports/android/adaptive/<density>/ic_launcher_background.png`
>
> Eğer bazı PNG dosyaları (foreground/background) henüz yoksa, bunların tasarım/export veya build/sync pipeline’ı ile üretilmesi gerekir; bu doküman sadece **var olan dosyaların** Android projesine nasıl alınacağını anlatır.

---

## A) Brand repo’dan Android projesine kopyalanacaklar

Varsayım:

- Brand repo kökü: `.../verasaha-brand`
- Android app module kökü: `.../MyAndroidApp/app`

1. **XML ve colors kaynakları (anydpi + colors)**

`verasaha-brand` içinden:

- `assets/exports/android/adaptive/res/mipmap-anydpi-v26/ic_launcher.xml`
- `assets/exports/android/adaptive/res/mipmap-anydpi-v26/ic_launcher_round.xml`
- `assets/exports/android/adaptive/res/values/colors.xml`

Bunları Android projesinde şu yolların altına kopyalayın (var olan dosyalarla birleştirerek):

- `app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml`
- `app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml`
- `app/src/main/res/values/colors.xml` (varsa merge; yoksa yeni dosya)

2. **Foreground / background PNG’ler (density bazlı)**

Eğer brand repo içinde aşağıdaki klasörler mevcutsa:

- `assets/exports/android/adaptive/mdpi/ic_launcher_foreground.png`
- `assets/exports/android/adaptive/mdpi/ic_launcher_background.png`
- `assets/exports/android/adaptive/hdpi/...`
- `assets/exports/android/adaptive/xhdpi/...`
- `assets/exports/android/adaptive/xxhdpi/...`
- `assets/exports/android/adaptive/xxxhdpi/...`

Bu PNG’leri Android projesinde ilgili `mipmap-*` klasörlerine kopyalayın:

- `app/src/main/res/mipmap-mdpi/ic_launcher_foreground.png`
- `app/src/main/res/mipmap-mdpi/ic_launcher_background.png`
- `app/src/main/res/mipmap-hdpi/...`
- `app/src/main/res/mipmap-xhdpi/...`
- `app/src/main/res/mipmap-xxhdpi/...`
- `app/src/main/res/mipmap-xxxhdpi/...`

> Not: Eğer bu PNG’ler brand repo’da henüz yoksa, tasarım ekibinden alınmalı veya brand build/export sürecine eklenmelidir.

---

## B) AndroidManifest / Gradle kontrolü

Çoğu projede ekstra ayar gerekmese de aşağıdakileri doğrulayın:

- `AndroidManifest.xml` içinde launcher activity ikon referansı:

```xml
<application
    android:icon="@mipmap/ic_launcher"
    android:roundIcon="@mipmap/ic_launcher_round"
    ...>
```

- Gradle tarafında özel bir ikon konfigürasyonu yoksa, varsayılan `@mipmap/ic_launcher` kullanımı yeterlidir.

Eğer proje farklı bir ikon adı kullanıyorsa (`@mipmap/app_icon` vb.), XML ve PNG dosyalarını o ada göre yeniden adlandırmanız gerekir.

---

## C) Doğrulama checklist

Android Studio içinde:

- [ ] `app/src/main/res/mipmap-anydpi-v26/` altında:
  - [ ] `ic_launcher.xml`
  - [ ] `ic_launcher_round.xml`
- [ ] `app/src/main/res/values/colors.xml` içinde adaptive icon background rengi (örn. `ic_launcher_background`) tanımlı.
- [ ] `app/src/main/res/mipmap-mdpi|hdpi|xhdpi|xxhdpi|xxxhdpi/` klasörlerinde:
  - [ ] `ic_launcher_foreground.png`
  - [ ] `ic_launcher_background.png`

Cihazda / emulatörde:

- [ ] Uygulamayı yükledikten sonra home screen’de ikonun **adaptive** davrandığını (farklı OEM shape’lerinde doğru göründüğünü) doğrulayın.

---

## Sync sonrası notu (Web vs Native)

- Web projeleri için brand sync (`scripts/sync-brand.js`) tipik olarak `public/brand` altına kopyalama yapar.
- **Native Android projelerinde** `public/brand` yoktur; bu dokümandaki adımlar **manuel kopyalama** içindir.
- Yani:
  - **Web/PWA**: `public/brand` altına otomatik sync.
  - **Android native**: `assets/exports/android/adaptive/...` içeriğini el ile `app/src/main/res/**` altına taşıma.  

