export async function fetchUsers() {
  const res = await fetch("http://localhost:8080/users", {
    cache: "no-store", // siempre hace fetch
  });

  if (!res.ok) {
    throw new Error("Error al obtener usuarios");
  }

  return res.json();
}
