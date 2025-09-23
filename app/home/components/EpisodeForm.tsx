'use client'

import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Episode } from "../model/EpisodeInterface";
import { toast } from "sonner";

const schema = z.object({
  title: z.string().min(6, "El título debe tener al menos 6 caracteres"),
  characters: z.string().regex(/^\d+-\d+-\d+-\d+-\d+$/, "Formato inválido. Ejemplo: 10-2-35-12-15"),
});

type FormFields = z.infer<typeof schema>;

interface Props {
  onCreate: (ep: Episode) => void;
}

export const EpisodeForm = ({ onCreate }: Props) => {
  const {register, handleSubmit, reset, formState: { errors, isSubmitting, isValid } } 
  
  = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    const newEpisode: Episode = {
      id: Date.now(),
      name: data.title,
      air_date: new Date().toLocaleDateString(),
      episode: "CUSTOM",
      // lo separa por los guiones del personaje 
      characters: data.characters.split("-").map((id) => id),
    };

    onCreate(newEpisode);
    toast.success("Episodio creado");
    reset();
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Crear Recurso para la lista API</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 p-3 border rounded"
      >
        {/*título */}
        <input
          {...register("title")}
          type="text"
          placeholder="Título del episodio"
          className="border p-2 rounded"
        />
        {errors.title && (
          <span className="text-red-500 text-sm">{errors.title.message}</span>
        )}

        {/* personajes */}
        <input
          {...register("characters")}
          type="text"
          placeholder="Ejemplo: 10-2-35-12-15"
          className="border p-2 rounded"
        />
        {errors.characters && (
          <span className="text-red-500 text-sm">
            {errors.characters.message}
          </span>
        )}

        {/* botón */}
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="bg-blue-500 text-white px-3 py-2 rounded disabled:opacity-50"
        >
          {isSubmitting ? "Guardando..." : "Crear Episodio"}
        </button>
      </form>
    </div>
  );
};