'use client'

import { useEffect, useState } from "react";
import { Episode } from "../model/EpisodeInterface";
import { EpisodeCard } from "./EpisodeCard";

interface Props {
  favorites: Episode[];
  onToggleFavorite: (ep: Episode) => void;
}

export const EpisodeGrid = ({ favorites, onToggleFavorite }: Props) => {
  const [episodes, setEpisodes] = useState<Episode[]>([]);

  useEffect(() => {
    getEpisodes();
  }, []);

  // fetch de la api
  const getEpisodes = async () => {
    const res = await fetch("https://rickandmortyapi.com/api/episode");
    const data = await res.json();
    setEpisodes(data.results);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Lista desde API</h2>
      <div className="grid grid-cols-2 gap-4">
        {episodes.map((ep) => (
          <EpisodeCard
            key={ep.id}
            episode={ep}
            isFavorite={favorites.some((fav) => fav.id === ep.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};