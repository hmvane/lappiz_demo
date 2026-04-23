"use client";

import { usePeople } from "./hooks/usePeople";
import { PeopleList } from "./components/people/PeopleList";
import { PersonForm } from "./components/people/PersonForm";

export default function Home() {
  const { people, createPerson, loading } = usePeople();

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-lg">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-2xl font-bold text-center mb-6">
            Registro Demo Lappiz
          </h1>

          <PersonForm onSubmit={createPerson} loading={loading} />

          {/* Lista */}
          <div className="mt-6 max-h-60 overflow-y-auto">
            <PeopleList people={people} />
          </div>

        </div>

      </div>

    </main>
  );
}