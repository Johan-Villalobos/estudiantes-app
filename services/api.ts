// services/api.ts
const BASE_URL = "https://estudiantes-tzgb.onrender.com";

export interface Estudiante {
  cedula: string;
  nombre: string;
  correo: string;
  celular: string;
  materia: string;
  nota1: number | null;
  nota2: number | null;
  nota3: number | null;
  nota4: number | null;
  definitiva: number | null;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Error desconocido");
  return data as T;
}

export function registrarEstudiante(
  body: Omit<Estudiante, "nota1" | "nota2" | "nota3" | "nota4" | "definitiva">,
) {
  return request<{ message: string; estudiante: Estudiante }>(
    "/api/estudiantes",
    {
      method: "POST",
      body: JSON.stringify(body),
    },
  );
}

export function buscarEstudiante(cedula: string, nombre: string) {
  const params = new URLSearchParams({ cedula, nombre }).toString();
  return request<Estudiante>(`/api/estudiantes/buscar?${params}`);
}

export function actualizarNotas(
  cedula: string,
  notas: Pick<Estudiante, "nota1" | "nota2" | "nota3" | "nota4">,
) {
  return request<{ message: string }>("/api/notas", {
    method: "PATCH",
    body: JSON.stringify({ cedula, ...notas }),
  });
}
