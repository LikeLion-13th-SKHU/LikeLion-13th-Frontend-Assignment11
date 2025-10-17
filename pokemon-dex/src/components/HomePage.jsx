import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ClipLoader } from "react-spinners";
import PokemonCard from "./PokemonCard";

function HomePage() {
  const [search, setSearch] = useState("");
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const { data: pokemonList = [], isLoading, isFetching } = useQuery({
    queryKey: ["pokemonList"],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/pokemon?limit=151`);
      return response.data.results;
    },
  });

  const filtered = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen grid">
      <div className="grid justify-center mt-8 gap-4 px-4">
        <h1 className="font-yg text-center text-5xl">포켓몬 도감</h1>

        <input
          className="font-yg m-auto border-2 border-gray-200 rounded-md w-72 max-w-full p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          type="text"
          placeholder="포켓몬 이름 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading || isFetching ? (
        <div className="grid place-items-center py-16">
          <ClipLoader size={60} color="#3b4cca" />
        </div>
      ) : (
        <ul
          className="
            grid gap-4 mt-10 px-4 max-w-6xl w-full mx-auto
            grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6
          "
        >
          {filtered.map((pokemon) => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))}
        </ul>
      )}

      {!isLoading && !isFetching && filtered.length === 0 && (
        <div className="grid place-items-center py-16 text-gray-500">
          해당 이름의 포켓몬이 없어요.
        </div>
      )}
    </div>
  );
}

export default HomePage;
