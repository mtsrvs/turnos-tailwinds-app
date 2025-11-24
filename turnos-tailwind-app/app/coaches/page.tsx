import { get } from "@/lib/api-client";
import CoachForm from "./coachForm";

async function getCoaches() {
  const res = await get("/professionals/", { cache: "no-store" });

  return res;
}

export default async function CoachesPage() {
const coaches = await getCoaches();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Coaches</h1>
      
      <CoachForm/>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <ul className="divide-y divide-blue-200">
          {coaches.map((u: any) => (
            <li key={u.id} className="py-3">
              <span className="font-medium">{u.firstName} {u.lastName} - {u.email} - {u.phone}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}