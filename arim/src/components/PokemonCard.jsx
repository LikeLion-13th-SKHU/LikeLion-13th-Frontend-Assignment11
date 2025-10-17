import { Link } from 'react-router-dom';

function getIdFromUrl(url) {
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1];
}

function PokemonCard({ pokemon }) {
  const id = getIdFromUrl(pokemon.url);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      className="flex flex-col items-center bg-gray-100 border border-gray-200 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-200 p-4"
    >
      <img src={imageUrl} alt={pokemon.name} className="w-20 h-20 mb-3" />
      <div className="capitalize text-gray-700 font-semibold text-lg">
        {pokemon.name}
      </div>
    </Link>
  );
}

export default PokemonCard;
