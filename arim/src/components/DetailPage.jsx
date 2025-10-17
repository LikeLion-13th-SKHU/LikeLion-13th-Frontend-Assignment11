import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';

const typeColors = {
  grass: 'bg-black text-white',
  poison: 'bg-black text-white',
};

function DetailPage() {
  const { name } = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const {
    data: pokemon,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['pokemonDetail', name],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/pokemon/${name}`);
      return response.data;
    },
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader size={60} color="#e60012" />
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-600 font-bold mt-20">
        포켓몬 정보를 불러오는 데 실패했습니다.
      </div>
    );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="flex flex-col items-center bg-white border-4 border-red-500 rounded-3xl shadow-2xl p-8 w-80">
        {/* 포켓몬 이미지 */}
        <div className="flex justify-center items-center w-36 h-36 mb-6 rounded-full border-2 border-black">
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="w-32 h-32"
          />
        </div>

        {/* 포켓몬 이름 */}
        <h1 className="text-4xl font-extrabold mb-4 capitalize text-gray-800 font-bh">
          {pokemon.name}
        </h1>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {pokemon.types.map((t) => {
            const colorClass = typeColors[t.type.name] || 'bg-black text-white';
            return (
              <span
                key={t.type.name}
                className={`${colorClass} px-3 py-1 rounded-full text-sm font-semibold`}
              >
                {t.type.name}
              </span>
            );
          })}
        </div>

        <ul className="w-full text-gray-700">
          {pokemon.stats.map((stat, index) => {
            const statName = stat.stat.name.replace('-', ' ').toUpperCase();

            const lineClass = 'border-t border-b border-red-300';

            return (
              <li
                key={stat.stat.name}
                className={`flex justify-between py-2.5 text-base ${lineClass}`}
              >
                <span className="font-bold text-gray-600 tracking-wider">
                  {statName}
                </span>
                <span className="text-gray-900 font-medium">
                  {stat.base_stat}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default DetailPage;
