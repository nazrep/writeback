# Audyt techniczny writeback.pl — grudzień 2026

**Data audytu:** 2026-12-10  
**Status:** ⚠️ WYMAGA UWAGI — 3 podatności CRITICAL (w tym RCE w Next.js)

---

## Podatności npm (CRITICAL / HIGH / MEDIUM)

**Łącznie: 27 podatności — 3 CRITICAL, 11 HIGH, 13 MODERATE**

### CRITICAL

| Pakiet | Zakres wersji | CVE / GHSA | Opis |
|--------|--------------|------------|------|
| `next` (via sharp) | <16.4.5 | GHSA-p293-qw3h-jr36 | **RCE bez autoryzacji** na serwerach Windows |
| `next` (via sharp) | <16.4.5 | GHSA-2xp9-vwfh-vxw4 | **RCE w Image Optimization API** przy plikach AVIF |
| `@sentry/nextjs` | 10.0.0 – 10.75.1 | GHSA-mchm-gjx6-7h55 | **Pominięcie middleware** przez Tunnel route |
| `cross-spawn` | 7.0.0 – 7.1.0 | GHSA-ghv9-86vm-4v8m / GHSA-m6qr-m48x-3xhh / GHSA-w3gc-668g-rf8f | **Command injection na Windows** |

> Środowisko produkcyjne (Vercel/Linux) łagodzi ryzyko CVE z `cross-spawn` (Windows-only), ale podatności Next.js są aktywne.

### HIGH

| Pakiet | Opis |
|--------|------|
| `zod` <4.6.6 | Wyczerpanie pamięci przy walidacji dużych kolekcji (GHSA-mrhx-c7xc-m3w5) |
| `brace-expansion` | DoS przez niekontrolowaną rekursję (3× GHSA) |
| `browserslist` <=4.28.6 | Niekontrolowany wzrost pamięci + zapis prototypu (GHSA-c83g-rgw3-j3cx / GHSA-73wf-gq98-2v4g) |
| `dompurify` <=3.4.18 | Pominięcie sanitizacji HTML (critical CVE) |
| Vite (dev) | Wielokrotne podatności na wyciek plików i wykonanie kodu |

### MODERATE

- `@vitest/mocker` <=4.1.11: Path Traversal + wstrzyknięcie kodu (dev only)
- `baseline-browser-mapping` >=2.0.0 <2.11.0: DoS na nieprawidłowym wejściu

---

## Nieaktualne zależności (major updates)

| Pakiet | Obecna wersja | Najnowsza | Priorytet | Uwagi |
|--------|--------------|-----------|-----------|-------|
| `next` | ^16.2.12 | **16.4.5** | 🔴 KRYTYCZNY | Poprawia RCE — wersja 16.4.5 wymagana |
| `@anthropic-ai/sdk` | ^0.100.1 | **1.12.0** | 🟡 ŚREDNI | Nowy major (v1.x od 2026-10-21), zmiany breaking — przejrzeć changelog przed aktualizacją |
| `stripe` | ^22.2.0 | **23.1.0** | 🟡 ŚREDNI | Nowy major (v23.x od 2026-10), możliwe zmiany API — przejrzeć changelog |
| `@sentry/nextjs` | ^10.69.0 | >10.75.1 | 🔴 KRYTYCZNY | Naprawa GHSA-mchm-gjx6-7h55 dostępna przez `npm audit fix` |
| `posthog-js` | ^1.411.0 | — | 🟢 OK | Sprawdzić ręcznie |

---

## Problemy bezpieczeństwa w kodzie

### 1. Brak limitu rozmiaru `image_base64` w `/api/checkout/route.ts` — HIGH

**Lokalizacja:** `app/api/checkout/route.ts:60`

```typescript
const imageContext = data.image_base64 ? await extractImageContext(data.image_base64) : "";
```

Brak sprawdzenia rozmiaru base64 przed wywołaniem Anthropic API. Atakujący może wysłać wielomegabajtowy payload, powodując:
- Nadmierne zużycie tokenów Anthropic (koszt finansowy)
- Możliwe wyczerpanie pamięci serwera

**Zalecenie:** Dodać limit rozmiaru przed użyciem:
```typescript
if (data.image_base64 && data.image_base64.length > 2_000_000) {
  return NextResponse.json({ error: "Image too large" }, { status: 413 });
}
```

### 2. Brak rate limitingu na `/api/checkout/route.ts` — HIGH

**Lokalizacja:** `app/api/checkout/route.ts`

Endpoint `/api/extract-image` ma rate limiting (10 req/min), ale `/api/checkout` nie ma żadnej ochrony. Pozwala to na:
- Masowe generowanie sesji Stripe (choć nie kończą się płatnością)
- Nadmierne wywołania Anthropic API (ekstrakcja obrazu w każdym checkout)

**Zalecenie:** Dodać `rateLimit()` analogicznie do extract-image.

### 3. Brak limitu rozmiaru `image_base64` w `/api/extract-image/route.ts` — MEDIUM

**Lokalizacja:** `app/api/extract-image/route.ts:17-18`

```typescript
const { image_base64 } = body;
if (!image_base64) return NextResponse.json({ error: "No image" }, { status: 400 });
```

Mimo że endpoint ma rate limit 10/min, brak limitu rozmiaru pozwala na wysyłanie dużych obrazów i generowanie kosztownych wywołań Anthropic.

**Zalecenie:** Dodać walidację rozmiaru (np. max 2MB base64 ≈ 2 000 000 znaków).

### 4. `blog/[slug]/page.tsx` — BRAK PROBLEMU (OK)

Slug jest skutecznie sanitizowany przez lookup w statycznej tablicy `POSTS`. Nieznany slug → `notFound()`. Użycie w URL-ach (`encodeURIComponent`) i JSON.stringify jest bezpieczne. Brak ryzyka XSS.

### 5. `webhook/stripe/route.ts` — BEZPIECZNY (OK)

- ✅ Weryfikacja podpisu Stripe (`webhooks.constructEvent`)
- ✅ Dedulikacja przez Redis (`nx: true`)
- ✅ Odrzucanie zdarzeń starszych niż 30 min
- ✅ Dane użytkownika pochodzą z zaufanego źródła (Stripe metadata)

### 6. `checkout/route.ts` — Dane wejściowe (UWAGA: luka potencjalna)

- ✅ Wszystkie pola tekstowe przycinane przez `trunc()`
- ✅ `doc_type` walidowany przez lookup w `DOC_TYPE_NAMES`
- ⚠️ `customer_email` przekazywany do Stripe bez walidacji formatu (niskie ryzyko — Stripe waliduje po swojej stronie)

---

## Rekomendacje (priorytetyzowane)

### Priorytet 1 — Natychmiast (do 48h)

1. **Zaktualizuj Next.js do 16.4.5** (RCE vulnerability):
   ```bash
   cd app && npm install next@16.4.5
   ```
   Sprawdź [listopadowy security release](https://nextjs.org/blog/november-2026-security-release).

2. **Uruchom `npm audit fix`** dla automatycznych napraw:
   ```bash
   cd app && npm audit fix
   ```
   Poprawi: `@sentry/nextjs`, `cross-spawn`, `brace-expansion`, `browserslist`, `zod`, `vite`.

### Priorytet 2 — Ten tydzień

3. **Dodaj limit rozmiaru image_base64 w `/api/checkout/route.ts`** — zapobiegnie nadmiernemu zużyciu Anthropic API i pamięci.

4. **Dodaj rate limiting do `/api/checkout/route.ts`** — analogicznie do extract-image (np. 5 req/min per IP).

### Priorytet 3 — Ten miesiąc

5. **Migracja `@anthropic-ai/sdk` z 0.100.1 → 1.x** — SDK w wersji 1.x ma breaking changes (nowa wersja API 2026-10-21, zmiana struktury typów). Zaplanować migrację z testami.

6. **Migracja Stripe SDK z 22.x → 23.x** — przejrzeć changelog przed aktualizacją. Obecna wersja 22.2.0 działa, ale traci nowości API Stripe.

---

## Podsumowanie

| Obszar | Status |
|--------|--------|
| Podatności npm | ⚠️ 3 CRITICAL (Next.js RCE + Sentry bypass), 11 HIGH |
| Next.js (aktualna: 16.2.12) | 🔴 Wymaga aktualizacji do 16.4.5 |
| Anthropic SDK | 🟡 Major update dostępny (0.100.1 → 1.12.0) |
| Stripe SDK | 🟡 Major update dostępny (22.2.0 → 23.1.0) |
| Weryfikacja webhook Stripe | ✅ Poprawna |
| Sanitizacja slug (blog) | ✅ Bezpieczna |
| Rate limiting API | ⚠️ Brakuje na /api/checkout |
| Limity rozmiaru pliku | ⚠️ Brakuje na /api/checkout i /api/extract-image |

**Najważniejsze działanie:** Zaktualizować Next.js do >=16.4.5 i uruchomić `npm audit fix`.
