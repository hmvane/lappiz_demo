import { Person } from "../types/Person";

const API_URL = "http://localhost:8000";

export const getPeople = async (): Promise<Person[]> => {
  const res = await fetch(`${API_URL}/getPeople`);
  return res.json();
};

export const addPerson = async (person: Person) => {
  await fetch(`${API_URL}/addPerson`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(person),
  });
};