# Next.js Brand Setup (Verasaha)

Bu doküman, **Next.js landing** projesinde verasaha-brand içeriğini tüketmek için gereken adımları özetler.

## 1. Sync komutu

Brand repo kökünden:

```bash
node scripts/sync-nextjs.js /path/to/next-app --clean
```

Bu komut, şuraya kopyalar:

- `/path/to/next-app/public/brand/`

İçerik:

- `public/brand/assets/**`
- `public/brand/site.webmanifest`
- `public/brand/verasaha.css`

---

## 2. Header / logo kullanımı

### SVG lockup (no-tagline)

```jsx
// Örnek: app/layout.tsx veya bir Header bileşeni içinde
export function Header() {
  return (
    <header className="vs-header">
      <img
        src="/brand/assets/svg/verasaha-lockup-horizontal-notag.svg"
        alt="Verasaha"
        className="vs-header__logo"
      />
    </header>
  );
}
```

### Web export PNG (no-tagline, light)

```jsx
<header className="vs-header vs-header--light">
  <img
    src="/brand/assets/exports/web/verasaha-header-notag-light-1200x220.png"
    alt="Verasaha"
    className="vs-header__logo"
  />
</header>
```

---

## 3. Head / manifest entegrasyonu

Next.js `app` router kullanıyorsanız `app/layout.tsx` içinde:

```tsx
export const metadata = {
  title: "Verasaha",
  description: "Saha Operasyon Sistemi",
  manifest: "/brand/site.webmanifest",
};
```

Alternatif olarak klasik `<Head>` kullanıyorsanız:

```tsx
<Head>
  <link rel="manifest" href="/brand/site.webmanifest" />
  <link rel="icon" type="image/png" sizes="32x32" href="/brand/assets/exports/favicon/favicon.png" />
  <link rel="icon" type="image/x-icon" href="/brand/assets/exports/favicon/favicon.ico" />
</Head>
```

---

## 4. CSS / token kullanımı

`public/brand/verasaha.css` doğrudan import edilmez; bunun yerine içindeki CSS değişkenleri projeye taşınabilir:

1. `verasaha-brand/assets/verasaha.css` dosyasını açın.
2. `:root` içindeki değişkenleri projenizin global CSS’ine (örn. `app/globals.css`) kopyalayın:

```css
:root {
  --vs-color-brand-blue: #0f6cff;
  --vs-color-brand-green: #22c55e;
  /* ... */
}
```

3. Bileşenlerinizde bu değişkenleri kullanın.

---

## 5. Özet

- Sync: `node scripts/sync-nextjs.js <next_path> --clean`
- Varlık path’leri:
  - `/brand/assets/svg/...`
  - `/brand/assets/exports/web/...`
  - `/brand/site.webmanifest`
  - CSS token’lar için: `verasaha-brand/assets/verasaha.css` içeriği global CSS’e kopyalanır.

