'use client'

import { Episode } from "../model/EpisodeInterface";
import { EpisodeCard } from "./EpisodeCard";

interface Props {
  favorites: Episode[];
  onToggleFavorite: (ep: Episode) => void;
}

export const Favorites = ({ favorites, onToggleFavorite }: Props) => {
  return (
    <div>
      <h2 className="text-xl mb-2">Favoritos</h2>
      <div>
        {favorites.map((ep) => (
          <EpisodeCard
            key={ep.id}
            episode={ep}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};