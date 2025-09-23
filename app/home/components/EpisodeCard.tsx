'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import { Episode } from "../model/EpisodeInterface";

interface Character {
  id: number;
  name: string;
  image: string;
}

interface Props {
  episode: Episode;
  isFavorite: boolean;
  onToggleFavorite: (ep: Episode) => void;
}

export const EpisodeCard = ({ episode, isFavorite, onToggleFavorite }: Props) => {
  const [characters, setCharacters] = useState<Character[]>([]);

  useEffect(() => {
    const fetchCharacters = async () => {
      // tomamos solo 5 personajes
      const firstFive = episode.characters.slice(0, 5);

    //fetch de la foto
      const promises = firstFive.map((url) => fetch(url).then((res) => res.json()));
      const results = await Promise.all(promises);

      setCharacters(results);
    };

    fetchCharacters();
  }, [episode]);

  return (
    <div className="border p-3 rounded shadow">

      <div className="flex justify-between mb-2">
        <h3 className="font-bold">{episode.name}</h3>
        <p className="text-sm text-gray-500">{episode.air_date}</p>
      </div>

      {/* personajes */}
      <div className="flex gap-3 overflow-x-auto">
        {characters.map((char) => (
          <div key={char.id} className="flex flex-col items-center text-xs">
            <Image
              src={char.image}
              alt={char.name}
              width={50}
              height={50}
              className="rounded-full"
            />
            <span>{char.name}</span>
          </div>
        ))}
      </div>

      {/* botón favoritos */}
      <button
        className={`mt-3 px-3 py-1 rounded ${
          isFavorite ? "bg-red-500" : "bg-green-500"
        } text-white`}
        onClick={() => onToggleFavorite(episode)}
      >
        {isFavorite ? "❌ " : "⭐"}
      </button>
    </div>
  );
};