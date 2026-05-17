import { useQuery } from "@tanstack/react-query"
import { fetchTrendingMovies, searchMlovies } from "../services/movie.service"

export const useTrendingMovies = (page:number) => {
  return useQuery ({
    queryKey : ["trending-movies" , page],
    queryFn :()=> fetchTrendingMovies(page),
    placeholderData:(prev)=>prev
  })
}

export const useSearchMovie = (query:string , page:number)=>{
  return useQuery ({
    queryKey : ["search-movies" ,query , page],
    queryFn : ()=> searchMlovies(query , page),
    enabled : !!query  && query.length>2
  })
}