import { Person } from "../../types/Person";

interface Props {
    person: Person;
};

export function PersonCard({ person }: Props) {
    return (

        <>
        <div className="border p-3 rounded mb-2 shadow-sm">
            <p className="font-semibold">{person.name}</p>
            <p className="text-gray-600">{person.email}</p>
        </div>
        
        </>
    );
}