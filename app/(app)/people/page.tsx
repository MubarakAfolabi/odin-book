import PeopleList from "@/components/people/PeopleList";
import { getPeople } from "@/lib/people";

export default async function PeoplePage() {
  const people = await getPeople();
  return <PeopleList initial={people} />;
}
