// export type Movie = {
//   title: string;
//   sub: string;
//   image: string;
//   badge?: string;
//   progress?: number;
// };
export type Movie = {
  title: string;
  sub: string;
  image: string;

  genre: string;
  year: number;
  type: "movie" | "tv";

  badge?: string;
  progress?: number;

  description?: string;
  imdbRating?: number;
  duration?: string;
};
export type FeaturedMovie = {
  title: string;
  year: string;
  duration: string;
  imdbRating: number;
  genre: string;
  image: string;
  description: string;
};

// export type FilterableMovie = {
//   title: string;
//   sub: string;
//   image: string;

//   genre: string;
//   year: number;
//   type: "movie" | "tv";
//   imdbRating: number;
//   duration: string;
//   description: string;

//   badge?: string;
//   progress?: number;
// };