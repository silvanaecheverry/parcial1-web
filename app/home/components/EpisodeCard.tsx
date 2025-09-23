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
}

export const EpisodeCard = ({ episode }: Props) => {
  const [characters, setCharacters] = useState<Character[]>([]);

  // buscamos los 5 personajes y los guardamos
  useEffect(() => {
    const fetchCharacters = async () => {
      const firstFive = episode.characters.slice(0, 5);

      const promises = firstFive.map(url => fetch(url).then(res => res.json()));
      const results = await Promise.all(promises);

      setCharacters(results);
    };

    fetchCharacters();
  }, [episode]);

  return (
    <div className="border p-3 rounded shadow">
      <div className="flex justify-between mb-2">
        <h3 className="font-bold">{episode.name}</h3>
        <p className="text-sm">{episode.air_date}</p>
      </div>

      <div className="flex gap-3">
        {characters.map(char => (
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
    </div>
  );
};