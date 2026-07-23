# VeraSaha UI Standards Contract

**Canonical path:** `config/UI_STANDARDS_CONTRACT.md`  
**Machine-readable companion:** `config/ui-component-contract.json`  
**Token foundation:** `config/design-tokens.json` + `config/TOKEN_CONTRACT.md`  
**Contract version:** `1.3.0`  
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
| Tertiary text action | Low-emphasis actionable command | `.admin-btn.admin-btn--tertiary` | Layout only; no ghost variant |
| Ghost action | **Not approved** | — | Do not invent |
| Text close (`Kapat`) | Secondary close contract (canonical) | `.admin-btn.admin-btn--secondary` (+ optional feature layout class) | No native unstyled button |
| Modal icon-only close | Optional alternative to text close | Shared App icon-close when implemented (§7b) | Do not invent ad-hoc; not for chips |
| Chip-clear | Dedicated clear/remove selection chrome | Consumer map after App adapter (§7c) | Not modal icon-close |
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
| **Tertiary** | Low-emphasis text/action command (row edit, open, similar) | `.admin-btn.admin-btn--tertiary` |

Kurallar:

- Cancel, primary/save ile görsel olarak yarışamaz veya onu geçemez.
- Tertiary, primary/secondary/destructive ile görsel veya semantik olarak yarışamaz.
- **Ghost action onaylı değildir**; tertiary yerine ghost icat edilmez.
- Eşdeğer semantik aksiyonlar App genelinde **aynı** canonical class/component kullanır.
- VeraSaha shared button contract varken düz native browser button kabul edilmez.
- Busy/disabled: native `disabled` + mevcut `.admin-btn:disabled` davranışı; paralel busy chrome yok.
- Navigation-only hedefler link kalır (`.admin-link` / `navigation-text`); yalnızca görsel stil için aksiyon link yapılmaz.

### Onaylı örnek (Meeting Notes edit actions)

| Action | Required presentation |
|--------|------------------------|
| `Düzenlemeyi iptal et` | Secondary / cancel → `.admin-btn.admin-btn--secondary` |
| `Değişiklikleri kaydet` | Primary → `.admin-btn` |
| `Kapat` | Close / secondary → `.admin-btn.admin-btn--secondary` |

### Tertiary text action standard

Brand tertiary text action **onaylıdır**. Ghost **onaylı değildir**.

| | |
|--|--|
| Canonical App class | `.admin-btn.admin-btn--tertiary` |
| Purpose | Low-emphasis text/action command |
| Typography role | `action-text` (düşük vurgu sunumu; primary fill yok) |

**Allowed (örnek):** row-level edit/open; low-emphasis command; `meeting-detail__action-link*` migration target; dashboard quick / secondary-low emphasis **yalnız** gerçekten actionable ise.

**Forbidden:** Save, Create, Submit, Confirm; destructive actions; Cancel, Close, Dismiss; breadcrumb; navigation-only link.

Landing mapping (consumer follow-on): `textLink` / muted text actions → tertiary semantiği; App `admin-*` class kopyalanmaz.  
Mobile mapping (gate kapalı): `TextButton` ↔ tertiary; implementasyon ayrı görev.

Onaylı tertiary örnek etiketi (contract / verify): `Dosyayı aç` → `.admin-btn.admin-btn--tertiary`.

---

## 6) Action ordering

Normal action groups (modal footer, dialog actions, form submit row):

1. Secondary / cancel **first** (DOM order left-to-right in LTR)
2. Primary or destructive completion **second**

Filter action groups (`.admin-filter-actions`): existing Listele / Temizle horizontal alignment and gap preserved; secondary/clear must not visually outrank primary list action.

Responsive: narrow viewports may stretch buttons (existing `.admin-modal__actions` media rule); ordering rule unchanged.

---

## 7) Close-action standard

- Modal/panel **canonical** close: text close via secondary button contract (`Kapat` + `.admin-btn.admin-btn--secondary`).
- Accessible name required (`aria-label` and/or visible text such as `Kapat`).
- `type="button"` required.
- Keyboard + shared modal dismiss directive behavior preserved (`appAdminModalBehavior` in App).
- Busy / non-dismissible states follow existing shared modal busy contract; do not invent a second Escape policy.
- Modal icon-only close is an **optional** Brand-approved alternative (§7b); not mandatory on every modal.
- Chip-clear is a **separate** contract (§7c); modal icon-close must not be reused for chips.

### Modal icon-only close

Modal icon-only close Brand-approved as an **optional** alternative. Text `Kapat` remains **canonical and sufficient**. Icon-only close is **not** co-canonical / mandatory for every modal.

| Rule | Requirement |
|------|-------------|
| Accessible name | Required; Turkish default `Kapat` unless context needs a more specific label |
| Element | Focusable control; App/Landing: `type="button"` where applicable |
| Focus | `:focus-visible` (or platform equivalent) required |
| Hit target | Minimum comfortable hit target: **44×44 CSS px** recommended |
| Keyboard | Tab-focusable; Enter/Space activate |
| Escape | Owned by modal behavior contract; busy / non-dismissible rules respected |
| Forbidden reuse | Must not be used for chip-clear / autocomplete clear without §7c |

**Allowed contexts:** modal/dialog header (App `.admin-modal*`; Landing dialog e.g. ContactForm KVKK).  
**Forbidden contexts:** chip remove; filter clear; combobox clear; toast dismiss (notification host owns dismiss).

Consumer implementation of a shared App icon-close component is **deferred**; until then do not invent feature-local modal × chrome. Landing KVKK Lucide X + `aria-label="Kapat"` aligns with this optional contract when remediated.

### Chip-clear contract

Dedicated chip-clear semantic contract is **approved**. **Consumer implementation is deferred.** Chip-clear must **not** share modal icon-close semantics.

**In scope:** removable selected chips; autocomplete selected values; filter selected values; clear single selection; clear all selection; relationship to `+N` compact selected summary.

**Accessible label patterns:**

- `"{label} seçimini kaldır"`
- `Seçimi temizle`
- `Tüm seçimleri temizle`

**Interaction:** interactive clear controls are focusable buttons; Enter and Space activate; dense hit target allowed but must remain accessible; decorative measurement-only close glyphs must **not** be interactive.

App evidence (future map): company multi-filter / search combobox clear patterns. Mobile future: search clear ↔ chip-clear (gate closed).

---

## 8) Form-control standard

| Element | Brand decision | App contract |
|---------|----------------|--------------|
| Label | Visible associated label | `.admin-label` / inline variant |
| Text / select / textarea | Shared chrome, focus, disabled | `.admin-input` |
| Help / hint | Adjacent helper, not toast | Existing field helper patterns |
| Validation error | Inline / role=alert where established | Field error + `.admin-msg--error` for page messages |
| Required status | Freeze: no new visual markers (§8d) | Label + validation + `aria-required` / helpers |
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

## 8d) Required-field marker freeze

**Freeze (Phase 2):** Do **not** add new visual required-field markers (new `*`, new “(zorunlu)” patterns, or parallel marker systems) in consumer features.

Current behavior remains **tolerated as known inconsistency** until a permanent product decision:

| Surface | Current evidence |
|---------|------------------|
| App | Profile visual `*`; `adminFormAriaRequired` helper elsewhere |
| Landing | Textual required indicator in some contexts (e.g. ContactForm `(zorunlu)`) |
| Mobile | Label `" *"` on many forms, not consistently (e.g. cancel reason) |

**Keep:** visible associated label; validation messages; `aria-required` / established helpers.

**Permanent required marker decision — deferred (user product choice later):**

- **A** — No visible marker; rely on label, validation, and `aria-required`
- **B** — Brand-controlled `*` marker
- **C** — Turkish “Zorunlu” marker

Until A/B/C is chosen and written, agents must not invent a third marker style.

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

Close: text `Kapat` canonical (§7); optional icon-only (§7b). Confirm dialogs: §10b. Body scroll lock: §10c (deferred).

### Confirm dialog policy

- **New** native `window.confirm` usage is **forbidden** where VeraSaha shared modal apply.
- Future migration target: shared admin modal confirm (App pattern: e.g. meeting note delete confirm).
- Initial future implementation preference: migrate **destructive** native confirms first (preference **B**); full remaining-native migration (**C**) is optional later.
- Existing native confirms (e.g. meeting complete, meeting file delete) do **not** block production demo; **consumer migration is deferred**.

### Body scroll locking (deferred)

Body scroll lock **implementation remains deferred**.

Known consumer inconsistency:

- App shared modal behavior directive currently does **not** own body scroll lock (focus trap + Escape only).
- Landing KVKK modal uses local `document.body.style.overflow = 'hidden'`.

Nested modal and mobile-browser overflow behavior require careful future design (App directive option and/or Brand-level cross-consumer contract). **No immediate implementation.**

---

## 11) Notification standard

| Kind | Default persistence (App) |
|------|---------------------------|
| Success / info | Transient (~5000 ms) |
| Warning / error | Persistent until dismiss (unless explicit duration) |

- Single central owner: `AppNotificationService` + `app-notification-host`.
- Feature-local duplicate toast/snackbar systems are prohibited.
- Field validation errors are not notifications unless product explicitly routes them through the host.
- **Inline validation must remain inline**; validation errors must **not** be converted into transient toast.
- Mutation result notifications remain centralized on the host.

### Loading semantic roles

Only **semantic loading roles** are documented now. **No full loading kit** and **no new Brand loading component** are approved.

| Role | Intent |
|------|--------|
| Page loading | Entire page/route busy |
| Section loading | Card/panel/section busy |
| List/table loading | Collection fetch busy |
| Button busy | Submit/action in flight (`disabled` + existing busy affordances) |
| Modal busy | Dialog non-dismissible / Escape blocked per shared modal busy |
| Inline async loading | Combobox/overlay/inline status text |

Already covered in part: button disabled/busy (§5); modal busy (§7 / App directive). Full spinner/skeleton kit remains **deferred**.

### Empty and error kit status

**Empty states (decision D now):** Reusable empty-state kit remains **deferred** (screenshot / user guide refresh / post-feedback). Typography roles `empty-title` and `empty-body` already exist (§8c). App empty-state kit and broader visual standardization remain deferred. Feature-local empties may continue until a later Brand/App contract.

**Error states:** Keep existing validation (§8) and notification (§11) standards. **No full error-state kit** now.

| Boundary | Status |
|----------|--------|
| Inline validation | Required inline; not toast |
| Transient / mutation notification | Central host |
| Inline section error contract | Optional; reconsider **post-feedback** |
| Blocking page / retryable / auth / forbidden / not-found kits | **Deferred** |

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

**Forbidden without documented exception:** recreating buttons, standard inputs/labels, checkboxes, modal action areas, notifications, shared focus/disabled/busy states; arbitrary new color/spacing/radius/shadow/z-index/breakpoint; parallel class systems that copy `admin-*` with different names; inventing ghost buttons or unapproved icon-close/chip chrome.

### App style-budget guard

**Hard rule:** Near-budget App component SCSS files must **not** receive **net new visual SCSS** without prior reduction. Angular style budgets must **not** be increased.

Near-budget / known risk surfaces (non-exhaustive):

- `meeting-list.component.scss` (styles often owned globally via `_meeting-list-shared.scss`)
- `shell-account-menu` component styles
- `company-multi-filter-combobox` component styles
- `tenant-company-list` component styles

Future visual tasks touching near-budget files must report: before size, after size, net delta, reduction or shared abstraction evidence, and budget warning/error state.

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
| Tertiary text action | `.admin-btn.admin-btn--tertiary` in `admin-ui.scss` (**consumer implementation deferred**) |
| Selection overlays / multiselect / chip-clear map | `src/styles/_selection-overlay.scss` + combobox components (**chip-clear adapter deferred**) |
| Notifications | `src/app/shared/notifications/*` |
| Modal behavior directive | shared admin modal behavior (App); scroll lock **not** owned yet (§10c) |
| Meeting detail link-button parallel set | `src/styles/_meeting-detail-shared.scss` — migrate to tertiary / admin-btn* (§18) |

Landing: `/brand/verasaha.css` + Tailwind preset; optional modal icon-close (e.g. KVKK) follows §7b.  
Mobile: `verasaha_tokens.dart` → ThemeData; semantic component catalog **deferred** (Mobile gate).

---

## 18) Known legacy / non-canonical inventory

| Surface | Issue | Canonical target | Future task type |
|---------|-------|------------------|------------------|
| Meeting Notes `Kapat` (pre-remediation) | Unstyled / incomplete close | `.admin-btn.admin-btn--secondary` | App visual remediation |
| Meeting Notes save (`Değişiklikleri kaydet` / add submit) | Uses `meeting-detail__action-link-btn` instead of primary `.admin-btn` | `.admin-btn` | App visual remediation |
| Meeting Notes cancel | Must remain secondary | `.admin-btn.admin-btn--secondary` | Verify in remediation |
| Meeting detail / participants / files / met-contacts row actions | Parallel `meeting-detail__action-link*` system | Migrate to `.admin-btn.admin-btn--tertiary` (or primary/secondary/danger where hierarchy requires) | App remediation (**deferred**) |
| Native `window.confirm` (meeting complete, file delete) | Browser confirm | Shared admin modal confirm (§10b); prefer destructive-first migrate | App remediation (**deferred**; does not block demo) |
| Landing KVKK body scroll lock | Local `document.body.style.overflow` | Future Brand/App scroll-lock contract (§10c) | Deferred |
| Required marker inconsistency | Profile `*`, Landing `(zorunlu)`, Mobile `" *"` | Freeze now (§8d); permanent A/B/C later | Deferred product decision |
| Any native `<button>` without `admin-btn` where shared contract applies | Non-canonical | Shared button classes | App remediation |

This inventory does **not** authorize new parallel systems.

---

## 19) Unresolved and deferred decisions

### Settled in Phase 2 (1.3.0) — do not re-open without Brand amendment

- Tertiary text action (`.admin-btn.admin-btn--tertiary`); ghost **not** approved
- Modal icon-only close as **optional** alternative; text `Kapat` canonical
- Chip-clear dedicated semantic contract (implementation deferred)
- Loading **roles** documented; full loading kit deferred
- Empty reusable kit deferred (decision D)
- Full error kit deferred; validation + notification standards kept
- Required-marker **freeze**; permanent A/B/C deferred
- Native confirm policy (forbid new; migrate preference B later)
- Body scroll lock implementation deferred
- App style-budget hard rule documented

### Still unresolved — `USER DECISION REQUIRED` before inventing

1. **Dedicated radio chrome** class set (if native radios need branded skin beyond browser default).
2. **Landing / Mobile semantic component catalogs** beyond tokens — token ownership settled; catalogs remain consumer-follow-on (Mobile gate closed).
3. **Permanent required-field marker** choice: A (none) / B (Brand `*`) / C (Turkish “Zorunlu”).

### Deferred implementation / kits (documented; not inventable as feature-local kits)

- Full spinner/skeleton loading kit
- App reusable empty-state kit and screenshot/guide visual standardization
- Inline section error contract (optional post-feedback) and page/retry/auth/forbidden/not-found error kits
- Chip-clear / tertiary / modal icon-close / confirm **consumer** adapters
- Body scroll lock in App directive or Brand-level cross-consumer contract

Agents must **stop and request a Brand-contract decision** rather than inventing unresolved items in feature CSS. Deferred kits must not be invented as parallel feature systems.

---

## 20) Version / change ownership

| Field | Value |
|-------|-------|
| Contract id | `verasaha-ui-standards-v1` |
| Version | `1.3.0` |
| Owner repo | `verasaha-brand` |
| Change process | PR or direct `main` per brand git policy; bump version on material semantic changes |
| Validator | `npm run verify:ui-contract` |
| Companion JSON | `config/ui-component-contract.json` |

Material changes update this document, the JSON companion, and the version fields together.

**Version note (1.3.0):** Header previously drifted at `1.0.0` while companion JSON was `1.2.0`. Phase 2 material bump aligns header, §20, and JSON to **`1.3.0`**.
