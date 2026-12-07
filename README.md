# BingeBox

Streaming-style web aplikacija za pregled filmova i serija, napravljena u Next.js-u. Podaci o naslovima se čitaju iz Supabase (Postgres) baze.

## Funkcionalnosti

- Hero slajder sa istaknutim filmovima (automatska rotacija)
- Redovi: Continue Watching, Trending Now, Popular Movies, TV Shows
- Pretraga po naslovu
- Filtriranje po žanru i minimalnoj IMDb oceni
- Sortiranje: najnovije, najstarije, najbolje ocenjeno, A–Z
- Odvojeni prikazi za filmove i serije

## Tehnologije

| Oblast | Korišćeno |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router) |
| UI | React 19 |
| Jezik | TypeScript |
| Baza | [Supabase](https://supabase.com) (PostgreSQL) |
| Klijent za bazu | `@supabase/supabase-js` |
| Stilovi | CSS (`app/globals.css`) |
| Linting | ESLint (`eslint-config-next`) |

## Kako radi

- `app/page.tsx` je server komponenta. Pri svakom zahtevu povlači podatke iz Supabase-a preko `lib/queries.ts` i prosleđuje ih klijentskoj komponenti.
- `components/HomeClient.tsx` je klijentska komponenta sa logikom pretrage, filtera i sortiranja.
- `contexts/AppContext.tsx` čuva stanje interfejsa (sekcija, pretraga, filteri, sortiranje).
- Baza ima dve tabele (`supabase/schema.sql`):
  - `titles` – filmovi i serije, grupisani poljem `section` (`continue_watching`, `trending`, `popular_movies`, `tv_shows`)
  - `featured_movies` – naslovi za Hero slajder
- Row Level Security je uključen: javnost može samo da čita (`select`), upis nije dozvoljen.
- Slike postera su u `public/posters/`, a u bazi se čuvaju samo putanje.

## Struktura projekta

```
app/            Next.js stranice i layout
components/     UI komponente (Hero, MovieRow, MovieCard, TopNav, Sidebar...)
contexts/       React context za stanje aplikacije
lib/            Supabase klijent i upiti
types/          TypeScript tipovi
public/         Slike (posteri, covers)
supabase/       schema.sql i seed.sql
```

## Pokretanje lokalno

1. Instaliraj zavisnosti:

   ```bash
   npm install
   ```

2. Napravi Supabase projekat, pa u **SQL Editor**-u pokreni redom `supabase/schema.sql` i `supabase/seed.sql`.

3. Kopiraj `.env.example` u `.env.local` i upiši svoje vrednosti:

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<project-id>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   Koristi samo **publishable** ključ. Pristup podacima ograničavaju RLS politike. **Secret / service_role ključ nikada ne stavljaj u kod ni u `.env.local` ove aplikacije.**

4. Pokreni razvojni server:

   ```bash
   npm run dev
   ```

   Aplikacija je na [http://localhost:3000](http://localhost:3000).

## Skripte

| Komanda | Opis |
| --- | --- |
| `npm run dev` | razvojni server |
| `npm run build` | produkcioni build |
| `npm run start` | pokretanje produkcionog build-a |
| `npm run lint` | ESLint provera |

## Bezbednost

- `.env.local` je u `.gitignore` i ne ide na GitHub. U repozitorijumu je samo `.env.example` sa praznim vrednostima.
- Baza dozvoljava isključivo čitanje preko javnog (`anon`) pristupa.
