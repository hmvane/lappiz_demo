import { Person } from "../../types/person";
import { PersonCard } from "./PersonCard";

interface Props {
  people: Person[];
}

export const PeopleList = ({ people }: Props) => {
  if (!people.length) {
    return <p>No hay interesados aún</p>;
  }

  return (
    <div>
      {people.map((person, index) => (
        <PersonCard key={index} person={person} />
      ))}
    </div>
  );
};