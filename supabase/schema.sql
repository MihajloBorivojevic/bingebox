-- Šema za movies_app. Pokreni u Supabase SQL Editor-u, pa zatim seed.sql.

create table if not exists public.titles (
  id           bigint generated always as identity primary key,
  section      text    not null check (section in ('continue_watching','trending','popular_movies','tv_shows')),
  position     int     not null,            -- redosled unutar sekcije
  title        text    not null,
  sub          text    not null,
  image        text    not null,            -- putanja u public/ (npr. /posters/dark.png)
  genre        text    not null,
  year         int     not null,
  type         text    not null check (type in ('movie','tv')),
  imdb_rating  numeric(3,1),
  duration     text,
  description  text,
  badge        text,
  progress     int check (progress between 0 and 100),
  unique (section, position)
);

create table if not exists public.featured_movies (
  id           bigint generated always as identity primary key,
  position     int  not null unique,
  title        text not null,
  year         text not null,
  duration     text not null,
  imdb_rating  numeric(3,1) not null,
  genre        text not null,
  image        text not null,
  description  text not null
);

-- Javno čitanje, bez upisa
alter table public.titles          enable row level security;
alter table public.featured_movies enable row level security;

create policy "public read titles"   on public.titles          for select using (true);
create policy "public read featured" on public.featured_movies for select using (true);

-- Pravo čitanja za javni (anon) i prijavljeni (authenticated) role
grant usage on schema public to anon, authenticated;
grant select on public.titles          to anon, authenticated;
grant select on public.featured_movies to anon, authenticated;
