"use client";
import { useSearchMovie, useTrendingMovies } from "@/features/movies/hooks/useTrendingMovies";
import MovieCard from "@/features/movies/components/MovieCard";
import { Movie } from "@/features/movies/types/movie";
import MovieCardSkelton from "@/features/movies/components/MovieCardSkelton";
import { useSearchParams , useRouter } from "next/navigation";

export default function Home() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = Number(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("query")||""
  const searchResult= useSearchMovie(searchQuery, page);
  const trendingResult=useTrendingMovies(page)
  const { data, isLoading, error } = searchQuery ? searchResult: trendingResult;
  const goToPage = (newPage: number) => {
    router.push(`/?page=${newPage}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-blak text-black dark:text-white">
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4 ">
          {Array.from({ length: 8 }).map((_, i) => (
            <MovieCardSkelton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) return <p>something went wrong</p>;

  return (
    <>
      <div className=" p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {data?.results?.map((movie: Movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            poster={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            rating={movie.vote_average}
          />
        ))}
      </div>

      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => goToPage(page - 1)}
          disabled={page === 1}
          className="px-4 py-2 dark:bg-zinc-700 bg-gray-300 text-black dark:text-white rounded transition-transform duration-300 hover:scale-110"
        >
          Prev
        </button>
        <span className="px-4 py-2">{page}</span>
        <button
          onClick={() => goToPage(page + 1)}
          className="px-4 py-2  dark:bg-zinc-700 bg-gray-300 text-black dark:text-white rounded transition-transform duration-300 hover:scale-110"
        >
          Next
        </button>
      </div>
    </>
  );
}
