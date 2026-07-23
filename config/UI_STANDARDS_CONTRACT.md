# VeraSaha UI Standards Contract

**Canonical path:** `config/UI_STANDARDS_CONTRACT.md`  
**Machine-readable companion:** `config/ui-component-contract.json`  
**Token foundation:** `config/design-tokens.json` + `config/TOKEN_CONTRACT.md`  
**Contract version:** `1.0.0`  
**Ownership:** `verasaha-brand` (visual foundations and reusable UI semantic decisions)

Bu belge VeraSaha ürününün **görsel ve etkileşim semantiği** için tek yetkili insan-okur sözleşmesidir. Token değerleri `design-tokens.json` içinde yaşar; bu sözleşme **hangi semantik elemanın hangi hiyerarşi ve consumer sözleşmesini** kullandığını tanımlar.

---

## 1) Purpose and ownership

| Katman | Sahip | Rol |
|--------|-------|-----|
| Görsel temel (renk, tipografi, space, shape, status) | `verasaha-brand` | Tek token kaynağı |
| Semantik UI kararı (primary/secondary/destructive, aksiyon sırası, close, form chrome, checkbox, modal, notification) | `verasaha-brand` (bu sözleşme) | Ürün kararı ve mapping |
| Platform adaptasyonu (Angular sınıf, Flutter widget, Landing Tailwind class) | Consumer repo | Kararı uygular; yeniden tanımlamaz |
| Feature layout (konum, content arrangement, feature-only spacing shell) | Feature kodu | Chrome yeniden üretmez |

**Onaylı karar:** Yeni görsel token, semantik variant, reusable pattern veya component state, consumer implementasyonundan **önce** brand sözleşmesine kaydedilir.

---

## 2) Consumer repositories

| Consumer | Path (workspace) | Brand rolü |
|----------|------------------|------------|
| App (Angular panel) | `app.verasaha.com` | Primary admin UI consumer; `admin-*` sınıfları |
| Landing (Next.js) | `verasaha.com` | Marketing/shell consumer; token + Tailwind preset |
| Mobile (Flutter) | `mobile.verasaha.com` | ThemeData / token Dart export consumer |

Consumer’lar platform-specific adapter yazabilir; ürün semantik hiyerarşisini bağımsız yeniden tanımlayamaz.

---

## 3) Token ownership

| Konu | Kaynak |
|------|--------|
| Tek yetkili token dosyası | `config/design-tokens.json` |
| Token üretim sözleşmesi | `config/TOKEN_CONTRACT.md` |
| Üretilmiş CSS | `assets/verasaha.css` (elle düzenlenmez) |
| Flutter export | `exports/flutter/verasaha_tokens.dart` |
| Tailwind bridge | `exports/tailwind/vs-preset.js` |

Yeni renk, spacing, radius, shadow, breakpoint veya z-index değeri: önce token sözleşmesi, sonra consumer.

Temel semantik CSS değişkenleri (örnek):

- `--vs-sys-color-primary`, `--vs-sys-color-on-primary`
- `--vs-sys-color-error`, `--vs-sys-color-on-error`
- `--vs-sys-color-success` / `warning` / `info` (+ container / on-* çiftleri)
- `--vs-sys-shape-corner-*`, `--vs-sys-space-*`, `--vs-sys-type-*`

Legacy alias (`--vs-blue`, `--vs-dark`, …) geçiş içindir; yeni kod sistem token’larını tercih eder.

---

## 4) Semantic component ownership

| Semantik | Brand kararı | App consumer contract (mevcut) | Feature-local |
|----------|--------------|--------------------------------|---------------|
| Primary button | Affirmative completion | `.admin-btn` (default = primary) | Layout only |
| Secondary / cancel / close text | Non-destructive alternative | `.admin-btn.admin-btn--secondary` | Layout only |
| Destructive | Irreversible / materially destructive | `.admin-btn.admin-btn--danger` | Layout only |
| Tertiary / ghost / link action | **Not a separate approved App button variant yet** | — | Do not invent; see §19 |
| Text close (`Kapat`) | Secondary close contract | `.admin-btn.admin-btn--secondary` (+ optional feature layout class) | No native unstyled button |
| Icon-only close | Allowed only if shared component exists | **No dedicated shared App icon-close component documented** | Do not invent |
| Action group | Secondary first, primary/destructive second | `.admin-modal__actions` or `.admin-filter-actions` | Feature wrapper OK |
| Form label | Canonical label chrome | `.admin-label` / `.admin-label--inline` | Feature field layout OK |
| Text input / select / textarea | Shared chrome | `.admin-input` (native `select`/`textarea` with same class where App pattern uses it) | No parallel chrome |
| Hint / validation | Shared message / field error | `.admin-msg--*` or established field error pattern | No duplicate toast for field errors |
| Filter checkbox | Shared filter checkbox | `.admin-filter-checkbox` + associated label | No `transform: scale` redesign |
| Modal | Shared dialog shell | `.admin-modal-backdrop` + `.admin-modal` (+ `--md`) + `__header` / `__actions` | Panel layout OK |
| Notification | Central host only | `AppNotificationService` + `app-notification-host` | Feature-local toast **yasak** |

Landing / Mobile mapping: token ve theme bridge kullanır; App `admin-*` sınıflarını kopyalamaz. Platform adapter’ları ayrı consumer görevlerinde güncellenir.

---

## 5) Button hierarchy

| Semantik | Kullanım | App class |
|----------|----------|-----------|
| **Primary** | Save, Create, Confirm, Apply, Continue | `.admin-btn` |
| **Secondary** | Cancel, Back, Close, Dismiss, non-destructive alternative | `.admin-btn.admin-btn--secondary` |
| **Destructive** | Delete, permanently revoke, irreversible confirm | `.admin-btn.admin-btn--danger` |

Kurallar:

- Cancel, primary/save ile görsel olarak yarışamaz veya onu geçemez.
- Eşdeğer semantik aksiyonlar App genelinde **aynı** canonical class/component kullanır.
- VeraSaha shared button contract varken düz native browser button kabul edilmez.
- Busy/disabled: native `disabled` + mevcut `.admin-btn:disabled` davranışı; paralel busy chrome yok.

### Onaylı örnek (Meeting Notes edit actions)

| Action | Required presentation |
|--------|------------------------|
| `Düzenlemeyi iptal et` | Secondary / cancel → `.admin-btn.admin-btn--secondary` |
| `Değişiklikleri kaydet` | Primary → `.admin-btn` |
| `Kapat` | Close / secondary → `.admin-btn.admin-btn--secondary` |

---

## 6) Action ordering

Normal action groups (modal footer, dialog actions, form submit row):

1. Secondary / cancel **first** (DOM order left-to-right in LTR)
2. Primary or destructive completion **second**

Filter action groups (`.admin-filter-actions`): existing Listele / Temizle horizontal alignment and gap preserved; secondary/clear must not visually outrank primary list action.

Responsive: narrow viewports may stretch buttons (existing `.admin-modal__actions` media rule); ordering rule unchanged.

---

## 7) Close-action standard

- Modal/panel close uses **one** documented pattern: text close via secondary button contract.
- Accessible name required (`aria-label` and/or visible text such as `Kapat`).
- `type="button"` required.
- Keyboard + shared modal dismiss directive behavior preserved (`appAdminModalBehavior` in App).
- Busy / non-dismissible states follow existing shared modal busy contract; do not invent a second Escape policy.
- Icon-only close: only after a shared component is approved in this contract (§19).

---

## 8) Form-control standard

| Element | Brand decision | App contract |
|---------|----------------|--------------|
| Label | Visible associated label | `.admin-label` / inline variant |
| Text / select / textarea | Shared chrome, focus, disabled | `.admin-input` |
| Help / hint | Adjacent helper, not toast | Existing field helper patterns |
| Validation error | Inline / role=alert where established | Field error + `.admin-msg--error` for page messages |
| Disabled / read-only | Reduced opacity / not-allowed cursor | `:disabled` on `.admin-input` / `.admin-btn` |

Feature-local CSS may own layout grids; must not recreate border, radius, focus ring, or disabled chrome for standard controls.

---

## 8b) Form-copy and placeholder standard

Visible field labels, text-input placeholders, and textarea guidance follow one natural-Turkish copy contract. Brand owns principles; feature text owners own exact domain wording.

### Visible label style

Visible field labels must:

* Use natural Turkish.
* Use sentence case.
* Be concise but unambiguous.
* Name the information requested from the user.
* Avoid internal property/model names.
* Avoid unnecessary punctuation.
* Avoid trailing colon characters.
* Avoid abbreviations unless they are established user terminology.
* Avoid slash-separated alternatives when natural wording is possible.

Approved transformation:

* `Şirket/müşteri adı` → `Şirket veya müşteri adı`

Additional deterministic examples:

* `Ad/Soyad` → `Ad ve soyad`
* `Telefon/GSM` → use the real intended concept (`Telefon numarası` or `Cep telefonu numarası`); do not guess when ambiguous.
* `Firma/Şirket` → `Firma veya şirket` only when both concepts genuinely apply.

Do not blindly replace every slash. A slash may remain when it is an established notation, format, unit, path, date representation, or technical value rather than alternative visible nouns.

### Placeholder role

A placeholder:

* Supplements the visible label.
* Never replaces the label.
* Must not be the only source of required instructions.
* Must remain concise.
* Must disappear safely when the user starts typing.
* Must not contain validation errors.
* Must not contain critical business rules that disappear while typing.
* Must not repeat the label mechanically when a useful example or format can be provided.
* Must not expose sensitive or real personal data.
* Must not imply a default value that will be saved automatically.

### Placeholder preference order

1. **Realistic example**, when an example helps:
   * `Örn. Nova Teknoloji`
   * `Örn. toplantı sonrası takip notu`
2. **Expected format**, when format is the main guidance:
   * `Örn. ad@firma.com`
   * `Örn. 05xx xxx xx xx`
3. **Concise action guidance**, when neither an example nor format is appropriate:
   * `Açıklamayı girin`
   * `Düzenleme gerekçesini yazın`

Do not add both a long help text and an identical placeholder.

### Applicable controls

The standard applies to editable:

* `input[type="text"]`, `email`, `tel`, `url`, `search`
* Text-like custom combobox/search inputs
* `textarea`

Password controls: retain or add a concise placeholder only when it improves the existing flow. Password policy must remain visible as help text and must not exist only in a placeholder.

Do not force placeholders onto: hidden inputs, checkboxes, radios, file inputs, native date/time controls, selects, disabled fields, read-only display fields, fields where a placeholder would be misleading, or controls already containing a fixed formatted mask that provides sufficient guidance.

Every omission from an otherwise applicable editable text field must have a clear reason.

### Accessibility

* Every control retains a visible associated label.
* Placeholder is not an accessible-name substitute.
* Existing `aria-describedby`, hint, and error relationships remain.
* Required status remains in the label/control contract, not only placeholder text.
* Placeholder changes must not alter validation timing or screen-reader error behavior.

### Consumer ownership

Brand owns: copy principles, placeholder principles, accessibility boundary, example/format/action hierarchy.

Feature text owners own: actual domain terminology, exact labels, exact examples, exact placeholder text.

Do not centralize every product string in Brand.

Approved App example (company/customer name field):

| Role | Copy |
|------|------|
| Visible label | `Şirket veya müşteri adı` |
| Placeholder | `Örn. Nova Teknoloji` |

---
## 8c) Semantic Typography Roles

Visible text maps to a documented semantic typography role. Equivalent roles share one Brand contract; different roles may differ. HTML element names alone are not the design contract.

### Role matrix

| Role id | Purpose | Size token | Weight token | Color token | Line-height token | App owner |
|---------|---------|------------|--------------|-------------|-------------------|-----------|
| `page-title` | Primary page heading | `--vs-sys-type-font-size-title-large` | `--vs-sys-type-font-weight-semibold` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | `.admin-page__title` |
| `page-description` | Introductory page text | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface-variant` | `--vs-sys-type-line-height-body-medium` | `.admin-hint` / page intro |
| `section-title` | Major content section | `--vs-sys-type-font-size-title-medium` | `--vs-sys-type-font-weight-semibold` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | section heading classes |
| `subsection-title` | Nested section | `--vs-sys-type-font-size-body-large` | `--vs-sys-type-font-weight-semibold` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | subsection headings |
| `modal-title` | Modal/panel heading | `--vs-sys-type-font-size-title-medium` | `--vs-sys-type-font-weight-semibold` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | `.admin-modal__header` title |
| `field-label` | Editable field / combobox label | `--vs-sys-type-font-size-label-field` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface-variant` | `--vs-sys-type-line-height-body-medium` | `.admin-label` |
| `inline-label` | Checkbox / radio / compact toggle label | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | `.admin-label--inline` text |
| `body` | Default readable content | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | body content |
| `body-secondary` | Supporting / meta text | `--vs-sys-type-font-size-body-small` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface-variant` | `--vs-sys-type-line-height-body-medium` | meta / secondary |
| `hint` | Non-critical input guidance | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface-variant` | `--vs-sys-type-line-height-body-medium` | `.admin-hint` |
| `validation-error` | Field / form error | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-error-container` | `--vs-sys-type-line-height-body-medium` | `.admin-msg--error` |
| `status` | Success / warning / info text | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | status on-container tokens | `--vs-sys-type-line-height-body-medium` | `.admin-msg--success` / `--warning` |
| `table-heading` | Table / list column heading | `--vs-sys-type-font-size-label-medium` | `--vs-sys-type-font-weight-semibold` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | `th` / list header |
| `empty-title` | Empty-state title | `--vs-sys-type-font-size-title-medium` | `--vs-sys-type-font-weight-semibold` | `--vs-sys-color-on-surface` | `--vs-sys-type-line-height-body-medium` | empty title |
| `empty-body` | Empty-state description | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-regular` | `--vs-sys-color-on-surface-variant` | `--vs-sys-type-line-height-body-medium` | empty body |
| `action-text` | Button / action label | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-semibold` | via button chrome | `--vs-sys-type-line-height-body-medium` | `.admin-btn` |
| `navigation-text` | Navigation / link label | `--vs-sys-type-font-size-body-medium` | `--vs-sys-type-font-weight-medium` | `--vs-sys-color-primary` | `--vs-sys-type-line-height-body-medium` | `.admin-link` / nav |
| `badge-text` | Badge / chip text | `--vs-sys-type-font-size-label-medium` | `--vs-sys-type-font-weight-medium` | container on-* tokens | `--vs-sys-type-line-height-body-medium` | chip / badge |

Font family for all roles: `--vs-sys-type-font-family` (or inherit from document root). Letter spacing: normal (no separate Brand letter-spacing token).

### `field-label` approved decision

Formalizes the user-approved Meeting company-filter label presentation and replaces feature-local approximate sizes (`0.82rem`).

| Property | Contract |
|----------|----------|
| Role | `field-label` |
| Raw size token | `sys.type.font-size-label-field` = `13px` → `--vs-sys-type-font-size-label-field` |
| Weight | `--vs-sys-type-font-weight-regular` |
| Color | `--vs-sys-color-on-surface-variant` |
| Line height | `--vs-sys-type-line-height-body-medium` (sole existing type line-height token; reused for label roles) |
| App class | `.admin-label` |
| Approved examples | `Görüşülen firmalar`, `Şirket veya müşteri adı` |

Do not use `field-label` for page/section/modal titles, table headings, buttons, empty states, or `inline-label` checkbox/radio text.

### Feature-local boundary

Feature CSS may own layout (display, grid, margin for spacing structure). Feature CSS must not declare reusable typography for a role that already exists here. Missing role → Brand decision first.

### Accessibility

Typography changes must preserve visible labels, `for`/`id`, heading hierarchy intent, modal titles, ARIA described-by/error relationships, and must not replace labels with placeholders.

---


## 9) Checkbox and filter-checkbox standard

- Filter / ownership checkboxes: `.admin-filter-checkbox` (1.1rem), label association required, clickable target via label.
- No broad unapproved `input[type="checkbox"]` redesign.
- No feature-local `transform` scaling of checkboxes.
- Runtime toggle sizing alignment is historical App evidence; new checkbox chrome still requires brand approval.

Radio: App does not yet expose a separately named shared radio chrome contract in `admin-ui.scss`. Until documented, do not invent a parallel radio skin (§19).

---

## 10) Modal / panel standard

| Part | App contract |
|------|--------------|
| Backdrop | `.admin-modal-backdrop` |
| Container | `.admin-modal` (default width), `.admin-modal--md` |
| Header | `.admin-modal__header` |
| Actions / footer | `.admin-modal__actions` |
| Behavior | Shared modal directive; one backdrop; sticky header/actions for true dialogs |

Feature panels (e.g. Meeting Notes) may use `.admin-modal` shell with feature layout classes, but must not invent a second action hierarchy or unstyled close control.

---

## 11) Notification standard

| Kind | Default persistence (App) |
|------|---------------------------|
| Success / info | Transient (~5000 ms) |
| Warning / error | Persistent until dismiss (unless explicit duration) |

- Single central owner: `AppNotificationService` + `app-notification-host`.
- Feature-local duplicate toast/snackbar systems are prohibited.
- Field validation errors are not notifications unless product explicitly routes them through the host.

---

## 12) Responsive behavior

- Prefer existing App breakpoints / modal clamp (`min(28rem/32rem, 100vw - 2rem)`).
- Do not add arbitrary breakpoints for one feature.
- Desktop fixes must not break tablet/mobile shells.
- Action groups may wrap or stretch on narrow viewports; semantic order stays.

---

## 13) Accessibility requirements

- Visible focus (`:focus-visible`) retained on shared controls.
- Accessible name for icon-less and icon controls.
- Native control semantics preferred; custom replacements only via shared components.
- Keyboard operation for modal dismiss and actions.
- Do not replace buttons with clickable `div`s.
- Preserve established `data-testid` / ARIA contracts unless the task explicitly updates them.

---

## 14) Feature-local CSS boundary

**Allowed:** feature layout, positioning, content arrangement, feature-specific wrappers that do not redefine chrome.

**Forbidden without documented exception:** recreating buttons, standard inputs/labels, checkboxes, modal action areas, notifications, shared focus/disabled/busy states; arbitrary new color/spacing/radius/shadow/z-index/breakpoint; parallel class systems that copy `admin-*` with different names.

---

## 15) Exception approval process

1. Document the gap in this contract under §18 / §19 (or a dated amendment).
2. Get explicit product/brand approval.
3. Record: reason, scope, expiry or remediation task id, consumer files.
4. Implement the exception only after the contract update is committed in `verasaha-brand`.

Silent feature exceptions are invalid.

---

## 16) New token / variant / component decision process

1. Classify need: token vs semantic variant vs shared component vs feature layout.
2. If reusable across surfaces → update brand contract (+ tokens if needed) first.
3. Run brand verification (`npm run verify:tokens`, `npm run verify:ui-contract`).
4. Then implement consumer adapter (App/Landing/Mobile) in a separate task.
5. Visual task reports must cite the brand section consulted.

---

## 17) Consumer implementation mapping (App)

| Semantic | Primary App location |
|----------|----------------------|
| Buttons / inputs / modal / filter checkbox | `src/styles/admin-ui.scss` |
| Selection overlays / multiselect | `src/styles/_selection-overlay.scss` |
| Notifications | `src/app/shared/notifications/*` |
| Modal behavior directive | shared admin modal behavior (App) |
| Meeting detail link-button parallel set | `src/styles/_meeting-detail-shared.scss` — **legacy / remediation** (§18) |

Landing: `/brand/verasaha.css` + Tailwind preset.  
Mobile: `verasaha_tokens.dart` → ThemeData (consumer wiring tasks).

---

## 18) Known legacy / non-canonical inventory

| Surface | Issue | Canonical target | Future task type |
|---------|-------|------------------|------------------|
| Meeting Notes `Kapat` (pre-remediation) | Unstyled / incomplete close | `.admin-btn.admin-btn--secondary` | App visual remediation |
| Meeting Notes save (`Değişiklikleri kaydet` / add submit) | Uses `meeting-detail__action-link-btn` instead of primary `.admin-btn` | `.admin-btn` | App visual remediation |
| Meeting Notes cancel | Must remain secondary | `.admin-btn.admin-btn--secondary` | Verify in remediation |
| Meeting detail / participants actions | Parallel `meeting-detail__action-link*` system | Migrate to `admin-btn*` or approve as documented exception | App remediation / brand amendment |
| Any native `<button>` without `admin-btn` where shared contract applies | Non-canonical | Shared button classes | App remediation |

This inventory does **not** authorize new parallel systems.

---

## 19) Unresolved decisions

`USER DECISION REQUIRED` before treating as settled:

1. **Tertiary / ghost / text-link button variant** for App: whether `meeting-detail__action-link*` becomes an approved brand tertiary contract or is fully migrated to `admin-btn*`.
2. **Icon-only modal close** shared component: glyph, hit target, and whether text `Kapat` remains the only approved close.
3. **Dedicated radio chrome** class set (if native radios need branded skin beyond browser default).
4. **Landing / Mobile semantic component catalogs** beyond tokens (platform-native button hierarchies) — token ownership is settled; component catalogs remain consumer-follow-on.

Agents must **stop and request a Brand-contract decision** rather than inventing these in feature CSS.

---

## 20) Version / change ownership

| Field | Value |
|-------|-------|
| Contract id | `verasaha-ui-standards-v1` |
| Version | `1.2.0` |
| Owner repo | `verasaha-brand` |
| Change process | PR or direct `main` per brand git policy; bump version on material semantic changes |
| Validator | `npm run verify:ui-contract` |
| Companion JSON | `config/ui-component-contract.json` |

Material changes update this document, the JSON companion, and the version fields together.
