-- Seed data for movies_app. Run after schema.sql.

insert into public.titles (section, position, title, sub, image, genre, year, type, imdb_rating, duration, description, badge, progress) values
  ('continue_watching', 0, 'The Last of Us', 'S2 E3 • 31m left', '/posters/theLastOfUs.png', 'Drama', 2025, 'tv', 8.7, '2 Seasons', null, null, 72),
  ('continue_watching', 1, 'House of the Dragon', 'S2 E5 • 18m left', '/posters/houseOfTheDragon.png', 'Fantasy', 2024, 'tv', 7.4, '4 Seasons', null, null, 85),
  ('continue_watching', 2, 'Dark', 'S2 E6 • 37m left', '/posters/dark.png', 'Mystery', 2020, 'tv', 8.7, '3 Seasons', null, null, 66),
  ('trending', 0, 'Dune: Part Two', '2024 • Sci-Fi', '/posters/dunePartTwo.png', 'Sci-Fi', 2024, 'movie', 8.5, '2h 46m', 'Paul Atreides unites with the Fremen while seeking revenge against those who destroyed his family.', '#1', null),
  ('trending', 1, 'Oppenheimer', '2023 • Drama', '/posters/oppenheimer.png', 'Drama', 2023, 'movie', 8.3, '3h 00m', 'The story of J. Robert Oppenheimer and the creation of the atomic bomb.', '#2', null),
  ('trending', 2, 'The Batman', '2022 • Action', '/posters/batman2023.png', 'Action', 2022, 'movie', 7.8, '2h 56m', 'Batman uncovers corruption in Gotham City while pursuing the Riddler.', '#3', null),
  ('trending', 3, 'Top Gun: Maverick', '2022 • Action', '/posters/topgunMaverick.png', 'Action', 2022, 'movie', 8.2, '2h 11m', 'Maverick returns to train a new generation of elite fighter pilots.', '#4', null),
  ('trending', 4, 'John Wick: Chapter 4', '2023 • Thriller', '/posters/johnWick4.png', 'Thriller', 2023, 'movie', 7.6, '2h 49m', 'John Wick uncovers a path to defeating the High Table.', '#5', null),
  ('trending', 5, 'Spider-Man: Across the Spider-Verse', '2023 • Animation', '/posters/spiderman.png', 'Animation', 2023, 'movie', 8.6, '2h 20m', 'Miles Morales embarks on an adventure across the multiverse.', '#6', null),
  ('popular_movies', 0, 'Interstellar', '2014 • Sci-Fi', '/posters/interstellar.png', 'Sci-Fi', 2014, 'movie', 8.7, '2h 49m', null, null, null),
  ('popular_movies', 1, 'Inception', '2010 • Sci-Fi', '/posters/inception.png', 'Sci-Fi', 2010, 'movie', 8.8, '2h 28m', null, null, null),
  ('popular_movies', 2, 'The Dark Knight', '2008 • Action', '/posters/theDarkKnight.png', 'Action', 2008, 'movie', 9, '2h 32m', null, null, null),
  ('popular_movies', 3, 'Gladiator', '2000 • Adventure', '/posters/gladiator.png', 'Adventure', 2000, 'movie', 8.5, '2h 35m', null, null, null),
  ('popular_movies', 4, 'Mad Max: Fury Road', '2015 • Action', '/posters/madMax.png', 'Action', 2015, 'movie', 8.1, '2h 00m', null, null, null),
  ('popular_movies', 5, 'Blade Runner 2049', '2017 • Sci-Fi', '/posters/bladeRunner.png', 'Sci-Fi', 2017, 'movie', 8, '2h 44m', null, null, null),
  ('tv_shows', 0, 'The Last of Us', '2 Seasons • Drama', '/posters/theLastOfUs.png', 'Drama', 2025, 'tv', 8.7, '2 Seasons', null, null, null),
  ('tv_shows', 1, 'Severance', '2 Seasons • Sci-Fi', '/posters/severance.png', 'Sci-Fi', 2025, 'tv', 8.7, '2 Seasons', null, null, null),
  ('tv_shows', 2, 'The Bear', '3 Seasons • Comedy', '/posters/theBear.png', 'Comedy', 2024, 'tv', 8.5, '3 Seasons', null, null, null),
  ('tv_shows', 3, 'Andor', '2 Seasons • Adventure', '/posters/andor.png', 'Adventure', 2025, 'tv', 8.4, '2 Seasons', null, null, null),
  ('tv_shows', 4, 'Dark', '3 Seasons • Mystery', '/posters/dark.png', 'Mystery', 2020, 'tv', 8.7, '3 Seasons', null, null, null),
  ('tv_shows', 5, 'Stranger Things', '5 Seasons • Sci-Fi', '/posters/strangerThings.png', 'Sci-Fi', 2025, 'tv', 8.6, '5 Seasons', null, null, null);

insert into public.featured_movies (position, title, year, duration, imdb_rating, genre, image, description) values
  (0, 'Welcome to Derry', '2025', '1h 10m', 8.1, 'Horror', '/cover.png', 'In 1962, a couple with their son move to Derry, Maine just as a young boy disappears. With their arrival, very bad things begin to happen in the town.'),
  (1, 'Oppenheimer', '2023', '3h', 8.3, 'Drama', '/oppenheimerCover.png', 'The story of J. Robert Oppenheimer and the creation of the atomic bomb.'),
  (2, 'The Batman', '2022', '2h 56m', 7.8, 'Action', '/batmanCover.png', 'Batman uncovers corruption in Gotham while tracking a serial killer.'),
  (3, 'Top Gun: Maverick', '2022', '2h 11m', 8.2, 'Action', '/topgunCover.png', 'Maverick returns to train a new generation of elite fighter pilots.');
