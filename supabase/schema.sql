-- Schema for movies_app. Run in the Supabase SQL Editor, then run seed.sql.

create table if not exists public.titles (
  id           bigint generated always as identity primary key,
  section      text    not null check (section in ('continue_watching','trending','popular_movies','tv_shows')),
  position     int     not null,            -- order within the section
  title        text    not null,
  sub          text    not null,
  image        text    not null,            -- path inside public/ (e.g. /posters/dark.png)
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

-- Public read-only access
alter table public.titles          enable row level security;
alter table public.featured_movies enable row level security;

create policy "public read titles"   on public.titles          for select using (true);
create policy "public read featured" on public.featured_movies for select using (true);

-- Read privileges for the public (anon) and authenticated roles
grant usage on schema public to anon, authenticated;
grant select on public.titles          to anon, authenticated;
grant select on public.featured_movies to anon, authenticated;
