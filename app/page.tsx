"use client";


import { usePeople } from "./hooks/usePeople";
import { PeopleList } from "./components/people/PeopleList";
import { PersonForm } from "./components/people/PersonCard";



export default function Home() {

  const { people, createPerson } = usePeople();
  return (
    <>
    <main>
      <h1>
        Registro de Interesados en la Demo Lappiz LowCode
      </h1>

      <PersonForm onSubmit={createPerson}></PersonForm>
      <PeopleList people={people}></PeopleList>
    </main>
    </>
  );
}
