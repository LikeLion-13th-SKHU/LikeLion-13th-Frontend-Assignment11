import { Link } from "react-router-dom";

function getIdFromUrl(url) {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

export default function PokemonCard({ pokemon }) {
  const id = getIdFromUrl(pokemon.url);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <li className="list-none">
      <Link
        to={`/pokemon/${pokemon.name}`}
        className="
          group grid justify-items-center gap-3
          bg-white rounded-2xl shadow-md border border-gray-200
          hover:shadow-lg transition-shadow p-5
          focus:outline-none focus:ring-2 focus:ring-indigo-400
        "
      >
        <img className="w-16 h-16" src={imageUrl} alt={pokemon.name} />
        <div className="text-sm font-semibold capitalize">
          {pokemon.name}
        </div>
      </Link>
    </li>
  );
}
