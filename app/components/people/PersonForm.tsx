import { FormEvent, useState } from "react";
import type { Person } from "../../types/Person";

interface Props {
  onSubmit: (person: Person)  => void;
}

export function PersonForm({ onSubmit }: Props) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email) return;

    onSubmit({ name, email });
    setName("");
    setEmail("");
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="mb-6">

        <input
          className="border p-2 mr-2"
          placeholder="Nombre Completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="on" />

          <input 
          className="border p-2 mr-2"
          placeholder="Correo electronico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="on" />

          <button className="bg-red-500 text-white px-4 py-2">
            Registrar
          </button>
      </form>
    </>
  );


}