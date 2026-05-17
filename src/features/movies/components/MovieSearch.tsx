"use client";
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { useRouter,  useSearchParams } from "next/navigation";

const MovieSearch = () => {
  const [input , setInput] = useState("");
  const debouncedQuery = useDebounce(input, 500);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(()=>{
    const query = searchParams.get("query") || ""
    setInput(query)
  }, [searchParams])

  useEffect(()=>{
    const params = new URLSearchParams (searchParams.toString())
    if (debouncedQuery){
      params.set('query', debouncedQuery)
      params.set("page" , "1")
    }else{
      params.delete("query")
    }
    router.push(`/?${params.toString()}`)
  },[debouncedQuery])

  return (
    <div className="p-4">
      <input
        className="w-full p-3 rounded-lg bg-white border border-gray-200 text-black dark:bg-inherit dark:text-inherit mb-6"
        placeholder="Search movies"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
};

export default MovieSearch;