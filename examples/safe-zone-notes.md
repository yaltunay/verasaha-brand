# Safe-Zone Notes (Verasaha Icons)

Bu not, Verasaha ikonlarının farklı platformlardaki kırpılma riskini azaltmak için kullanılan **safe-zone oranlarını** açıklar.

## Neden %66?

Farklı platformlar (Android launcher mask’ları, PWA maskable ikonları, iOS/Flutter adaptive ikonları) ikonları genellikle:

- Daire, squircle veya farklı şekilli mask’lar içine yerleştirir.
- Mask’ın kenarlarına çok yakın duran çizgileri veya düğümleri kısmen kırpabilir.

Bu yüzden:

- 1024x1024 bir tuvalde ikonun **yaklaşık %66’lık** bir alana oturması (yaklaşık 676px’lik bir bbox) pratik bir denge sağlar:
  - Yeterince büyük ve okunaklı,
  - Kenarlardan yeterli boşluk (safe-zone) ile kırpılmaya dayanıklı.

## Hangi yerlerde safe-zone uygulanıyor?

- **Flutter / Android adaptive foreground**
  - `scripts/sync-flutter.js` içinde:
    - `adaptive_foreground.png` üretimi 1024x1024 kanvastadır.
    - İkon, bu tuvalin yaklaşık `%66`’sına ölçeklenir ve ortalanır (transparan arka plan).
  - Android tarafında launcher mask’ları (daire, squircle vb.) bu foreground’u kullanırken kırpma riski azalır.

- **Android adaptive foreground PNG’leri**
  - `scripts/build-icons.js` içinde:
    - `assets/exports/android/adaptive/<density>/ic_launcher_foreground.png` üretiminde ikon,
      ilgili boyutun yaklaşık `%66`’sına ölçeklenerek ortalanır.
    - Arka plan transparan kalır; arka plan rengi `colors.xml` içindeki Dark Navy (#0B1220) ile sağlanır.

- **PWA maskable ikonlar**
  - `scripts/build-icons.js` içinde:
    - `assets/exports/pwa/maskable-192.png`
    - `assets/exports/pwa/maskable-512.png`
  - Bu ikonlar Dark Navy (`#0B1220`) arka plan üzerinde render edilir; ikonun kendisi yine yaklaşık `%66`’lık safe-zone içinde ölçeklenir ve ortalanır.

## Daha büyük görünüm istenirse?

İleride ikonun daha büyük görünmesi istenirse, safe-zone oranı ayarlanabilir:

- Örneğin `%66` yerine `%70` kullanmak için:
  - `scripts/build-icons.js` ve `scripts/sync-flutter.js` içindeki `scale: 0.66` değerleri `0.7` olarak güncellenebilir.
- Trade-off:
  - Daha büyük ikon = daha az boşluk = bazı cihaz veya tema kombinasyonlarında kenar kırpılma riskinin artması.

Genel öneri:

- Varsayılan olarak `%66` safe-zone kullanmak,
- Markete ve cihaz çeşitliliğine göre görsel testlerden sonra gerekirse küçük adımlarla (örn. %68, %70) yeniden ayarlamaktır.

