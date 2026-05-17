export type Movie = {
  id:number,
   title: string,
  poster_path:string,
  vote_average:number
  
}

export type MovieDetails = {
  id: number,
  title: string,
  overview: string,
  poster_path: string | null,
  backdrop_path : string | null,
  vote_average: number
}

export type FavoriteMovie = {
  id:number,
  title:string,
  poster:string,
  rating:number
}