import Link from "next/link";
import useFavorites from "../hooks/useFavorites";

type Props = {
  id: number;
  title: string;
  poster: string;
  rating: number;
};

const MovieCard = ({ id, title, poster, rating }: Props) => {

  const {toggleFavorite , isFavorite} = useFavorites()

  return (
    <Link href={`/movie/${id}`}>
      <div className="relative bg-gray-200 dark:bg-inherit rounded-xl overflow-hidden shadow-xl">
        
        <button onClick={ (e)=>{
          e.preventDefault();
          toggleFavorite({id,title,poster,rating})}} 
          className="absolute top-2 right-2 text-xl z-20 corsur-pointer">
          {isFavorite(id)? '❤️' : '🤍' }
        </button>
        <img
          src={poster}
          alt={title}
          className=" w-full h-[400px] object-cover"
        />
        <div className="p-3">
          <h3 className="dark:text-inherit text-black  font-semibold">{title}</h3>
          <p className="text-yellow-400">{rating}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
