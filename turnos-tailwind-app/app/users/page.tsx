import UserForm from "./userForm";
import { fetchUsers } from "@/lib/userService";

async function getUsers() {
  const res = await fetch("http://localhost:8080/users/all", {
    cache: "no-store",   // 🔥 Importante: siempre hace el request
  });
console.log(res);
  if (!res.ok) {
    throw new Error("Error al obtener usuarios");
  }

  return res.json();
}


export default async function UsersPage() {
const users = await getUsers();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Usuarios</h1>

        {/* Formulario */}
      <UserForm />
      
      <div className="bg-white shadow-lg rounded-lg p-6">
        <ul className="divide-y divide-blue-200">
          {users.map((u: any) => (
            <li key={u.id} className="py-3">
              <span className="font-medium">{u.firstName} {u.lastName} - {u.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}