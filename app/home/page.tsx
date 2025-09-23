'use client'

import { useState, useEffect } from "react";
import { Episode } from "./model/EpisodeInterface";
import { EpisodeGrid } from "./components/EpisodeGrid";
import { Favorites } from "./components/Favorites";
import { toast } from "sonner";

export default function HomePage() {
  const [favorites, setFavorites] = useState<Episode[]>([]);

  // cargar favoritos desde localStorage al inicio
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // agregar o quitar de favoritos
  const handleToggleFavorite = (ep: Episode) => {
    const exists = favorites.some((fav) => fav.id === ep.id);
    let updated: Episode[];

    if (exists) {
      updated = favorites.filter((fav) => fav.id !== ep.id);
      toast.error(`${ep.name} eliminar de favoritos ❌`);
    } else {
      updated = [...favorites, ep];
      toast.success(`${ep.name} agregar a favoritos ⭐`);
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {/* Lista desde API */}
      <div className="col-span-2 border p-4">
        <EpisodeGrid favorites={favorites} onToggleFavorite={handleToggleFavorite} />
      </div>

      {/* Favoritos */}
      <div className="border p-4">
        <Favorites favorites={favorites} onToggleFavorite={handleToggleFavorite} />
      </div>
    </div>
  );
}