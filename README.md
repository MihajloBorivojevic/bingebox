# BingeBox

A streaming-style web app for browsing movies and TV shows, built with Next.js. Title data is read from a Supabase (Postgres) database.

## Features

- Hero slider with featured titles (auto-rotating)
- Rows: Continue Watching, Trending Now, Popular Movies, TV Shows
- Search by title
- Filter by genre and minimum IMDb rating
- Sort by newest, oldest, highest rated, or A–Z
- Separate views for movies and TV shows

## Tech stack

| Area | Used |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router) |
| UI | React 19 |
| Language | TypeScript |
| Database | [Supabase](https://supabase.com) (PostgreSQL) |
| Database client | `@supabase/supabase-js` |
| Styling | Plain CSS (`app/globals.css`) |
| Linting | ESLint (`eslint-config-next`) |

## How it works

- `app/page.tsx` is a server component. On every request it fetches data from Supabase through `lib/queries.ts` and passes it to a client component.
- `components/HomeClient.tsx` is a client component that handles search, filtering, and sorting.
- `contexts/AppContext.tsx` holds UI state (section, search, filters, sorting).
- The database has two tables (see `supabase/schema.sql`):
  - `titles` – movies and TV shows, grouped by the `section` column (`continue_watching`, `trending`, `popular_movies`, `tv_shows`)
  - `featured_movies` – titles for the hero slider
- Row Level Security is enabled: the public can only read (`select`); writes are not allowed.
- Poster images live in `public/posters/`; the database stores only their paths.

## Project structure

```
app/            Next.js pages and layout
components/     UI components (Hero, MovieRow, MovieCard, TopNav, Sidebar...)
contexts/       React context for app state
lib/            Supabase client and queries
types/          TypeScript types
public/         Images (posters, covers)
supabase/       schema.sql and seed.sql
```

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a Supabase project, then run `supabase/schema.sql` followed by `supabase/seed.sql` in the **SQL Editor**.

3. Copy `.env.example` to `.env.local` and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<project-id>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   Use the **publishable** key only. Access to data is restricted by RLS policies. **Never put the secret / service_role key in the code or in this app's `.env.local`.**

4. Start the development server:

   ```bash
   npm run dev
   ```

   The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm run start` | run the production build |
| `npm run lint` | ESLint check |

## Security

- `.env.local` is in `.gitignore` and is never committed. The repository only contains `.env.example` with placeholder values.
- The database allows read-only access for public (`anon`) requests.
