"use client";

import Link from "next/link";
import MovieSearch from "@/features/movies/components/MovieSearch";
import { useTheme } from "@/providers/theme-provider";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="w-full flex fixed z-1000 items-center justify-between px-6 bg-white dark:bg-inherit shadow-md">
      
      <Link href="/" className="text-2xl font-bold text-black dark:text-inherit">
        🎬 MovieTime
        </Link>

      <div className="flex-1 pt-4 mx-10">
        <MovieSearch />
      </div>

  
      <div className="flex items-center gap-4">

        <Link
          href="/favorites"
          className=" text-xl transition-transform hover:scale-125 duration-300 "
        >
          ❤️ 
        </Link>
  
        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded text-lg bg-gray-200 dark:bg-inherit text-black dark:text-inherit 
          transition-transform hover:scale-110 duration-300">
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
