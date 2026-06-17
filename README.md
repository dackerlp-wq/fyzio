# Fyzio Animals — web kliniky

Next.js (App Router) + TypeScript projekt pro veterinární fyzioterapii v Kladně.
Stejný design jako schválený návrh — žlutozlatá paleta.

## Spuštění na localhost

Potřebuješ Node.js 18+ (ideálně 20+).

```bash
npm install
npm run dev
```

Pak otevři **http://localhost:3000**.

- `/` — domovská stránka
- `/rezervace` — rezervační formulář (4 kroky: služba → termín → údaje → potvrzení)

## Struktura

```
app/
  layout.tsx          # html + fonty (Fraunces, Inter)
  globals.css         # celá paleta a styly (CSS proměnné v :root)
  page.tsx            # domovská stránka
  rezervace/page.tsx  # stránka s rezervací
components/
  Nav.tsx             # horní lišta + navigace (mobilní menu)
  Footer.tsx          # patička (kontakt, otevírací doba)
  Rezervace.tsx       # rezervační průvodce (zatím lokální stav)
  RevealInit.tsx      # animace při scrollování
lib/                  # (zatím prázdné — sem přijde Supabase klient)
```

## Co je hotové
- Kompletní domovská stránka v žluté paletě
- Rezervační formulář s kalendářem a sloty (data jsou zatím jen ukázková)
- Stav rezervace „čeká na potvrzení" (dle dohody schvaluje fyzioterapeutka)

## Další kroky (backend)
1. **Supabase** — projekt + tabulky `services`, `availability`, `bookings`.
2. Rezervaci napojit přes Server Action / API route, ukládat do `bookings` se stavem `pending`.
3. **Admin** (`/admin`) — přihlášení, seznam rezervací ke schválení, „zavřít den".
4. **E-maily** (Resend) — potvrzení po schválení.
5. **Nasazení** na Vercel.

Barvy se mění na jednom místě — v `app/globals.css` v bloku `:root`.
```
