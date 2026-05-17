import { useQuery } from "@tanstack/react-query"
import { fetchTrendingMovies } from "../services/movie.service"



export const useMovies = (page:number)=>{
    return useQuery({
        queryKey: ["trending-movies" , page],
        queryFn: ()=> fetchTrendingMovies (page),
        placeholderData:(prev)=>prev,
    })
}