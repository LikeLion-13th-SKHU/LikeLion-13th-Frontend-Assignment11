import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';
import PokemonCard from './PokemonCard';

function HomePage() {
  const [search, setSearch] = useState('');
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const {
    data: pokemonList = [],
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ['pokemonList'],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/pokemon?limit=151`);
      return response.data.results;
    },
  });

  const filtered = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center min-h-screen p-8 gap-8 ">
      <h1 className="text-4xl font-extrabold text-gray-800 font-bh">
        포켓몬 도감
      </h1>

      <input
        type="text"
        placeholder="포켓몬 이름 검색"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-80 p-3 border border-gray-300 rounded-xl shadow-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-400 "
      />

      {isLoading || isFetching ? (
        <div className="flex justify-center items-center w-full h-64">
          <ClipLoader size={60} color="#3b4cca" />
        </div>
      ) : (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {filtered.map((pokemon) => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default HomePage;
