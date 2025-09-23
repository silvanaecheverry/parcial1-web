'use client'

import { useState, useEffect } from "react";
import { Episode } from "./model/EpisodeInterface";
import { EpisodeGrid } from "./components/EpisodeGrid";
import { Favorites } from "./components/Favorites";
import { EpisodeForm } from "./components/EpisodeForm";
import { toast } from "sonner";

export default function HomePage() {
  const [favorites, setFavorites] = useState<Episode[]>([]);
  const [customEpisodes, setCustomEpisodes] = useState<Episode[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const handleToggleFavorite = (ep: Episode) => {
    const exists = favorites.some((fav) => fav.id === ep.id);
    let updated: Episode[];

    if (exists) {
      updated = favorites.filter((fav) => fav.id !== ep.id);
      toast.error(`${ep.name} eliminado de favoritos `);
    } else {
      updated = [...favorites, ep];
      toast.success(`${ep.name} agregado a favoritos `);
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const handleAddEpisode = (ep: Episode) => {
    setCustomEpisodes([...customEpisodes, ep]);
  };

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {/* Lista desde API */}
      <div className="col-span-2 border p-4">
        <EpisodeGrid favorites={favorites} onToggleFavorite={handleToggleFavorite} />
        {/* episodios creados en el form*/}
        {customEpisodes.map((ep) => (
          <div key={ep.id} className="mt-2 p-2 border rounded">
            <h3 className="font-bold">{ep.name}</h3>
            <p>{ep.air_date}</p>
          </div>
        ))}
      </div>

      {/* Favoritos */}
      <div className="border p-4">
        <Favorites favorites={favorites} onToggleFavorite={handleToggleFavorite} />
      </div>

      {/* Crear Recurso */}
      <div className="border p-4 col-span-1">
        <EpisodeForm onCreate={handleAddEpisode} />
      </div>
    </div>
  );
}