import { getMovieDetails } from "@/features/movies/services/movie.service";
import { MovieDetails } from "@/features/movies/types/movie";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const MoviePage = async ({ params }: Props) => {

  const { id } = await params;

  const movie: MovieDetails = await getMovieDetails(Number(id));

  const backdrop = movie.backdrop_path
    ? `http://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "/fallback.jpg";

  return (
    <div className="text-white w-full min-h-screen">
      <div className="relative h-screen w-full overflow-hidden ">
        <img
          src={backdrop}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-10" />

        <div className="absolute bottom-0 left-0 z-30 px-8 py-40 overflow-y-auto  ">
          <div>
            <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
            <p className="text-yellow-400 mb-2"> ⭐ {movie.vote_average}</p>
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">OverView</h2>
            <p className="text-gray-300">{movie.overview}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoviePage;
