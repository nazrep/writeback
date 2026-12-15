## Audyt dostępności writeback.pl — 2026-12-15

**Standard:** WCAG 2.1 AA  
**Zakres:** app/page.tsx · app/zamow/FormWizard.tsx · app/blog/page.tsx · app/blog/[slug]/page.tsx · components/SiteHeader.tsx · components/CookieBanner.tsx  
**Poprzedni audyt:** dostepnosc-2026-09.md  
**Status:** ⚠️ WYMAGA UWAGI — wszystkie 11 znalezisk z audytu wrześniowego nadal otwarte

---

> **⚠️ Regresja procesu:** Żadne z krytycznych ani średniopriorytowych znalezisk z audytu 2026-09 nie zostało naprawione. Poniżej raport z aktualnym stanem + 2 nowe znaleziska.

---

### Naruszenia WCAG 2.1 AA (krytyczne)

#### 1. Brak zarządzania fokusem po zmianie kroku w wizardzie *(otwarte od 2026-09)*
**Kryterium:** WCAG 2.4.3 Focus Order / 2.1.1 Keyboard  
**Plik:** `app/zamow/FormWizard.tsx:529`

Funkcja `navigate(newStep)` wywołuje wyłącznie `setStep(newStep)`. Po przejściu do kolejnego kroku fokus pozostaje na przycisku z poprzedniego kroku (który znika z DOM) lub przesuwa się do body. Użytkownik czytnika ekranu nie wie, że treść się zmieniła.

**Poprawka:**
```tsx
const stepHeadingRef = useRef<HTMLHeadingElement>(null);

function navigate(newStep: number) {
  setDirection(newStep > step ? "forward" : "back");
  setStep(newStep);
  setTimeout(() => stepHeadingRef.current?.focus(), 50);
  posthog.capture("wizard_step", { step: newStep, step_name: STEPS[newStep], doc_type: docType });
}

// W JSX każdego kroku — np. krok 1:
<h1 ref={stepHeadingRef} tabIndex={-1} className="text-2xl font-bold text-gray-900 mb-2">
  Co się stało?
</h1>
```

---

#### 2. Kontrast kolorów — tekst pomocniczy *(otwarte od 2026-09)*
**Kryterium:** WCAG 1.4.3 Contrast (Minimum) — wymagane minimum 4,5:1 dla normalnego tekstu

| Klasa Tailwind | HEX | Tło | Ratio | Wynik |
|---|---|---|---|---|
| `text-gray-400` | `#9ca3af` | `#ffffff` | ~2,47:1 | ❌ FAIL |
| `text-gray-500` | `#6b7280` | `#ffffff` | ~4,48:1 | ❌ FAIL |
| `text-indigo-200` | `#c7d2fe` | `#4f46e5` | ~4,16:1 | ❌ FAIL |
| `text-indigo-300` | `#a5b4fc` | `#4f46e5` | ~3,07:1 | ❌ FAIL |

`text-gray-400` jest używany powszechnie: opisy, daty, podpisy, hint-y w polach, legenda statystyk (page.tsx:254, 268, FormWizard.tsx). `text-indigo-200/300` to tekst w sekcjach CTA na tle indigo-600 (page.tsx:634, blog/[slug]/page.tsx:203).

**Poprawka:**
- `text-gray-400` → `text-gray-600` (`#4b5563`, ~5,91:1) dla treści informacyjnych
- `text-gray-500` → `text-gray-600` dla opisów i podpisów
- `text-indigo-200` → `text-white` lub `text-white/90` w sekcjach CTA na tle indigo-600

---

#### 3. Banner cookie bez roli i etykiety *(otwarte od 2026-09)*
**Kryterium:** WCAG 4.1.3 Status Messages / 4.1.2 Name, Role, Value  
**Plik:** `components/CookieBanner.tsx:62`

Banner pojawia się dynamicznie bez `role="dialog"`, `role="alert"` ani `aria-label` — czytniki ekranu go nie ogłaszają.

**Poprawka:**
```tsx
<div
  role="dialog"
  aria-label="Ustawienia plików cookie"
  aria-modal="false"
  className="fixed bottom-0 left-0 right-0 z-50 ..."
>
```

---

#### 4. Input kodu promocyjnego bez etykiety *(otwarte od 2026-09)*
**Kryterium:** WCAG 1.3.1 Info and Relationships / 4.1.2 Name, Role, Value  
**Plik:** `app/zamow/FormWizard.tsx:1152`

```tsx
<input
  type="text"
  value={promoInput}
  placeholder="Wpisz kod"
  // brak id, brak aria-label, brak powiązanego <label>
/>
```

Placeholder nie zastępuje etykiety — znika po wpisaniu tekstu.

**Poprawka:**
```tsx
<label htmlFor="promo-code" className="sr-only">Kod rabatowy</label>
<input
  id="promo-code"
  aria-label="Kod rabatowy"
  type="text"
  value={promoInput}
  placeholder="Wpisz kod"
  ...
/>
```

---

### Naruszenia WCAG 2.1 AA (średniego priorytetu)

#### 5. Brak `aria-expanded` na przycisku mobilnego menu *(otwarte od 2026-09)*
**Kryterium:** WCAG 4.1.2 Name, Role, Value  
**Plik:** `components/SiteHeader.tsx:37`

Przycisk hamburger ma `aria-label="Menu"` ale brak `aria-expanded={open}` — czytnik nie informuje o stanie menu.

**Poprawka:**
```tsx
<button
  onClick={() => setOpen(o => !o)}
  aria-label="Menu"
  aria-expanded={open}
  aria-controls="mobile-nav"
  className="..."
>
...
{open && (
  <div id="mobile-nav" className="sm:hidden ...">
```

---

#### 6. Brak `aria-current="step"` w stepperze wizarda *(otwarte od 2026-09)*
**Kryterium:** WCAG 1.3.1 / 4.1.2  
**Plik:** `app/zamow/FormWizard.tsx:371`

Aktywny krok jest wizualnie wyróżniony (ring-4), ale brak `aria-current="step"`. Czytniki ekranu nie informują, który krok jest aktywny.

**Poprawka:**
```tsx
<div
  className={`w-9 h-9 rounded-full ...`}
  {...(i === step ? { "aria-current": "step" } : {})}
>
```

---

#### 7. Brak ARIA i obsługi klawiatury w custom date pickerze *(otwarte od 2026-09)*
**Kryterium:** WCAG 2.1.1 Keyboard / 4.1.2  
**Plik:** `app/zamow/FormWizard.tsx:446`

Przycisk otwierający: brak `aria-expanded`, `aria-haspopup`. Dropdown: brak obsługi Escape, brak nawigacji strzałkami, zamknięcie tylko przez `mousedown`.

**Poprawka minimalna:**
```tsx
<button
  type="button"
  onClick={() => setOpen(o => !o)}
  aria-expanded={open}
  aria-haspopup="dialog"
  aria-label={`Wybierz datę${value ? `: ${display}` : ""}`}
  className={btnCls}
>
```
Zalecane długoterminowo: zastąpić custom picker `<input type="date">`.

---

#### 8. Filtry kategorii na blogu bez stanu aktywności *(otwarte od 2026-09)*
**Kryterium:** WCAG 1.3.1  
**Plik:** `app/blog/page.tsx:58–80`

Aktywny filtr ma wizualne wyróżnienie (bg-indigo-600), ale brak `aria-current="page"`.

**Poprawka:**
```tsx
<Link
  href={`/blog${langParam}`}
  aria-current={!cat ? "page" : undefined}
  className={`... ${!cat ? "bg-indigo-600 text-white ..." : "..."}`}
>
```

---

#### 9. Ikony gwiazdek bez alternatywy tekstowej *(otwarte od 2026-09)*
**Kryterium:** WCAG 1.1.1 Non-text Content  
**Plik:** `app/page.tsx:433`

5 ikon gwiazdek renderowanych bez tekstu alternatywnego ani `role="img"`.

**Poprawka:**
```tsx
<div role="img" aria-label="Ocena: 5 gwiazdek" className="flex gap-0.5">
  {[1,2,3,4,5].map(i => (
    <svg key={i} aria-hidden="true" width="11" height="11" fill="#fbbf24">...</svg>
  ))}
</div>
```

---

#### 10. Dekoracyjne SVG bez `aria-hidden` *(otwarte od 2026-09, rozszerzone)*
**Kryterium:** WCAG 1.1.1  
**Pliki:** `app/page.tsx`, `app/blog/[slug]/page.tsx`

Następujące SVG nie mają `aria-hidden="true"` — czytnik może je ogłaszać jako puste elementy:

**app/page.tsx:**
- Strzałki CTA (linie: 251, 390, 453, 546, 645)
- Checkmarki trust strip (linia 350)
- Strzałka łącząca kroki (linia 371)
- Ikona wyniku w case studies (linia 414)
- Ikona tarczy "Podstawa:" (linia 420)
- Strzałka FAQ (linia 613)

**app/blog/[slug]/page.tsx — NOWE:**
- Strzałka breadcrumb powrót (linia 136)
- Strzałka w przycisku CTA (linia 212)

**Poprawka:** dodaj `aria-hidden="true"` do każdego z ww. `<svg>`.

---

#### 11. Brak `aria-label` na głównej nawigacji *(otwarte od 2026-09)*
**Kryterium:** WCAG 2.4.1 Bypass Blocks  
**Plik:** `components/SiteHeader.tsx:19`

Na stronie jest 5 elementów `<nav>` (1 header + 4 footer). Footer navs mają `aria-label`, header nav nie — czytniki nie potrafią ich odróżnić.

**Poprawka:**
```tsx
<nav aria-label="Główna nawigacja" className="hidden sm:flex items-center gap-7 text-sm">
```

---

#### 12. *(NOWE)* Brak `aria-live` na sekcji podglądu pisma
**Kryterium:** WCAG 4.1.3 Status Messages  
**Plik:** `app/zamow/FormWizard.tsx:971–1070`

Stan sekcji podglądu zmienia się asynchronicznie (ładowanie → błąd → gotowe) bez ogłaszania do czytnika ekranu.

**Poprawka:**
```tsx
<div aria-live="polite" aria-atomic="true">
  {previewLoading && <span className="sr-only">Generuję podgląd pisma…</span>}
  {previewText && <span className="sr-only">Podgląd gotowy. Przewiń żeby zobaczyć pismo.</span>}
  {previewError && <span className="sr-only">Nie udało się wygenerować podglądu.</span>}
  {/* reszta sekcji */}
</div>
```

---

### Co jest OK ✓

- **Ikony w STEPS, TYPES** — wszystkie mają `aria-hidden="true"` w tablicach danych (page.tsx)
- **Komponent `<Field>`** — prawidłowo wiąże `<label>` z `<input>` przez `useId()` i `htmlFor` (FormWizard.tsx:496–522)
- **Wymagane pola** — mają `aria-hidden="true"` na gwiazdce i `<span className="sr-only"> (wymagane)</span>`
- **Komunikaty błędów** — używają `role="alert"` i `aria-describedby` (FormWizard.tsx:520)
- **Facebook share** — `aria-label="Udostępnij na Facebooku"`, SVG ma `aria-hidden` (blog/[slug]/page.tsx:170–178)
- **Przycisk hamburger** — ma `aria-label="Menu"` (SiteHeader.tsx:37)
- **Przycisk zarządzania cookies** — ma `aria-label="Zarządzaj ustawieniami cookies"` (CookieBanner.tsx:94)
- **Footer** — ma `role="contentinfo"` (page.tsx:654)
- **Nawigacje w footer** — mają `aria-label` (page.tsx:664, 672, 682)
- **Artykuł bloga** — semantyczny `<article>` z `<header>` (blog/[slug]/page.tsx)
- **FAQ** — native `<details>/<summary>` — dostępne klawiaturowo
- **indigo-600 na białym** — `#4f46e5 / #ffffff` → ~6,2:1 ✓ Passes AA
- **indigo-700 na białym** — ~7,8:1 ✓ Passes AA
- **Główny button CTA** — ma `focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2` (page.tsx:248)
- **SVG w FAQ blog/[slug]** — strzałka rozwijania ma `aria-hidden="true"` (linia 260)
- **Błąd checkout** — ma `role="alert"` (FormWizard.tsx:1231)

---

### Konkretne poprawki z linią kodu

| # | Plik | Linia | Zmiana | Priorytet |
|---|---|---|---|---|
| 1 | `FormWizard.tsx` | 529 | Dodaj `useRef<HTMLHeadingElement>` + `setTimeout(() => ref.focus(), 50)` w `navigate()` | Krytyczny |
| 2 | `FormWizard.tsx` | 1152 | Dodaj `<label htmlFor="promo-code" className="sr-only">Kod rabatowy</label>` i `id="promo-code"` | Krytyczny |
| 3 | `CookieBanner.tsx` | 62 | Dodaj `role="dialog"` i `aria-label="Ustawienia plików cookie"` na div bannera | Krytyczny |
| 4 | `page.tsx` | globalnie | `text-gray-400` → `text-gray-600`, `text-gray-500` → `text-gray-600` dla treści; `text-indigo-200` → `text-white` w sekcjach CTA | Krytyczny |
| 5 | `SiteHeader.tsx` | 37 | Dodaj `aria-expanded={open}` i `aria-controls="mobile-nav"` na przycisk | Średni |
| 6 | `FormWizard.tsx` | 371 | Dodaj `aria-current={i === step ? "step" : undefined}` na div kroku | Średni |
| 7 | `FormWizard.tsx` | 446 | Dodaj `aria-expanded={open}` i `aria-haspopup="dialog"` i `aria-label` na przycisk datepickera | Średni |
| 8 | `blog/page.tsx` | 58, 69 | Dodaj `aria-current={!cat ? "page" : undefined}` na aktywny filtr | Średni |
| 9 | `page.tsx` | 433 | Opakuj gwiazdki w `<div role="img" aria-label="Ocena: 5 gwiazdek">`, dodaj `aria-hidden` | Średni |
| 10 | `page.tsx` | 251, 350, 371, 390, 414, 420, 453, 546, 613, 645 | Dodaj `aria-hidden="true"` do dekoracyjnych SVG | Średni |
| 11 | `blog/[slug]/page.tsx` | 136, 212 | Dodaj `aria-hidden="true"` do SVG breadcrumb i CTA | Średni |
| 12 | `SiteHeader.tsx` | 19 | Dodaj `aria-label="Główna nawigacja"` na `<nav>` | Średni |
| 13 | `FormWizard.tsx` | 971 | Opakuj sekcję podglądu w `<div aria-live="polite">` z ukrytymi komunikatami statusu | Średni |

---

**Łącznie:** 4 krytyczne · 9 średnich · 0 nowych krytycznych od września  
**Uwaga:** Brak postępu od 3 miesięcy. Zalecane wdrożenie poprawek #1–#4 przed kolejnym audytem.
