"use client";
import { useEffect, useState } from "react";
import { FavoriteMovie } from "../types/movie";

const useFavorites = () => {
    
  const [favorites, setFavorites] = useState<FavoriteMovie[]>(() => {

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("favorites");
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });
  
  // save
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // add or delete
  const toggleFavorite = (movie: FavoriteMovie) => {
    setFavorites((prev) => {
      const exists = prev.find((m) => m.id === movie.id);
      if (exists) {
        return prev.filter((m) => m.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  };

  const isFavorite = (id: number) => {
    return favorites.some((m) => m.id === id);
  };

  return { favorites, toggleFavorite, isFavorite };
};

export default useFavorites;
