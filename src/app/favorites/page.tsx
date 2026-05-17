"use client"
import MovieCard from "@/features/movies/components/MovieCard"
import useFavorites from "@/features/movies/hooks/useFavorites"

const FavoritesPage = () => {
    const {favorites} = useFavorites()

  return (
    <div className="p-6 " >

        <h1 className="text-3xl font-bold mb-6 text-black dark:text-inherit">My Favorites Movie</h1>

        {favorites.length === 0 && (
            <p className="text-gray-400 text-center  mt-10">No favorites movies ...</p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 ">
            {favorites.map((movie)=>(
                <MovieCard 
                key={movie.id}
                id={movie.id}         
                title={movie.title}
                poster={movie.poster}
                rating={movie.rating}/>
            ))}
        </div>
    </div>
  )
}

export default FavoritesPage