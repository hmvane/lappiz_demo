import { Person } from "../types/person";

const API_URL = "http://localhost:3000/people";

export const getPeople = async () => {
  const res = await fetch(`${API_URL}/getPeople`, {
    method: "GET",
    cache: "no-store"
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error obteniendo personas");
  }

  return data;
};

export const addPerson = async (person: Person) => {
  const res = await fetch(`${API_URL}/addPerson`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(person),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error creando persona");
  }

  return data;
};