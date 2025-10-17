import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ClipLoader } from "react-spinners";

export default function DetailPage() {
  const { name } = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const { data: pokemon, isLoading, isError } = useQuery({
    queryKey: ["pokemonDetail", name],
    queryFn: async () => {
      const { data } = await axios.get(`${BASE_URL}/pokemon/${name}`);
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="grid place-items-center min-h-[60vh]">
        <ClipLoader size={60} color="#e60012" />
      </div>
    );
  }
  if (isError) {
    return (
      <div className="grid place-items-center min-h-[60vh] text-red-600">
        포켓몬 정보를 불러오는 데 실패했습니다.
      </div>
    );
  }

  return (
    <div className="grid place-items-start py-16 px-4">
      <div
        className="
          w-full max-w-xl bg-white rounded-2xl shadow-xl border border-red-500/80
          p-10 grid gap-6
        "
      >
        <div className="grid place-items-center">
          <div className="grid place-items-center w-40 h-40 rounded-full border-4 border-gray-800">
            <img
              className="w-16 h-16"
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
            />
          </div>
        </div>

        <h1 className="font-yg text-3xl text-center tracking-wide">
          {pokemon.name.toUpperCase()}
        </h1>

        <div className="grid grid-flow-col auto-cols-max gap-2 justify-center">
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className="inline-flex items-center rounded-full bg-black text-white px-2 py-0.5 text-xs"
            >
              {t.type.name}
            </span>
          ))}
        </div>

        <ul className="grid gap-2 border-t-2 border-red-400 pt-4">
          {pokemon.stats.map((stat) => (
            <li
              key={stat.stat.name}
              className="
                grid grid-cols-2 items-center
                border-b border-red-300 py-2 text-sm
              "
            >
              <span className="font-medium">{stat.stat.name.toUpperCase()}</span>
              <span className="justify-self-end font-semibold">{stat.base_stat}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
