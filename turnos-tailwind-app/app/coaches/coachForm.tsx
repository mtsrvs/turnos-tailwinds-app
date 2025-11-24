"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { get, post } from "@/lib/api-client";

export default function CoachForm() {
    const router = useRouter();

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [email, setEmail] = useState("");
    const [addressId, setAddressId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const coach = { firstName: nombre, lastName: apellido, email: email, addressId: Number(addressId) };

    const res = await post("/professionals/", coach);
    setNombre("");
    setApellido("");
    setEmail("");
    setAddressId("");

    router.refresh();   // 🔥 REFRESCA LA LISTA AUTOMÁTICAMENTE
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 bg-white shadow-md rounded-lg p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold">Agregar nuevo coach</h2>

      <div>
        <label className="block text-sm font-medium">Nombre</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Apellido</label>
        <input
          type="text"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Address id</label>
        <input
          type="text"
          value={addressId}
          onChange={(e) => setAddressId(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Guardar
      </button>
    </form>
  );
}