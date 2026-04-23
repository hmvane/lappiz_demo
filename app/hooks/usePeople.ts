"use client";

import { useEffect, useState } from "react";
import { getPeople, addPerson } from "../services/people.service";
import { Person } from "../types/person";

export const usePeople = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPeople = async () => {
    try {
      setLoading(true);
      const data = await getPeople();
      setPeople(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching people:", error);
    } finally {
      setLoading(false);
    }
  };

  const createPerson = async (person: Person) => {
    try {
      setLoading(true);
      await addPerson(person);

      // 🔥 opción 1 (segura)
      await fetchPeople();

      // 🔥 opción 2 (más pro - opcional)
      // setPeople(prev => [...prev, person]);

      alert("Usuario registrado correctamente");
    } catch (error) {
      console.error("Error creating person:", error);
      alert("Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  return {
    people,
    loading,
    createPerson,
  };
};