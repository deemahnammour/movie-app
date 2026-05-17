import { api } from "@/lib/api";

export const fetchTrendingMovies = async (page :number=1)=> {
    const {data} = await api.get(`/trending/movie/day?page=${page}`)
    return data;
}

export const searchMlovies = async(query:string ,page:number)=> {
    const {data} = await api.get(`/search/movie?query=${query}&page=${page}`)
    return data;
}

export const getMovieDetails = async (id:number)=> {
    const {data} = await api.get(`/movie/${id}`)
    return data ; 
}