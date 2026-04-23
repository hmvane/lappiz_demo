"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Person } from "../../types/Person";
import { Input } from "../iu/Input";
import { Button } from "../iu/Button";

const schema = z.object({
  name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().trim().email("Correo inválido"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  onSubmit: (person: Person) => void;
  loading?: boolean;
}

export const PersonForm = ({ onSubmit, loading }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const submit = async (data: FormData) => {
    try {
      await onSubmit(data);
      reset();
    } catch {
      // no resetear si hay error
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="mb-6">
      <div className="mb-3">
        <Input
          placeholder="Nombre Completo"
          {...register("name")}
          error={errors.name?.message}
        />
      </div>

      <div className="mb-3">
        <Input
          placeholder="Correo Electrónico"
          {...register("email")}
          error={errors.email?.message}
        />
      </div>

      <Button
        type="submit"
        disabled={loading}>
        {loading ? "Guardando..." : "Registrar"}
      </Button>
    </form>
  );
};