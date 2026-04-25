// context/EstudiantesContext.tsx
import React, { createContext, useContext, ReactNode } from "react";
import {
  registrarEstudiante as apiRegistrar,
  buscarEstudiante as apiBuscar,
  actualizarNotas as apiActualizar,
  Estudiante,
} from "../services/api";

export type { Estudiante };

interface EstudiantesContextType {
  agregarEstudiante: (
    e: Omit<Estudiante, "nota1" | "nota2" | "nota3" | "nota4" | "definitiva">
  ) => Promise<void>;
  buscarEstudiante: (cedula: string, nombre: string) => Promise<Estudiante | null>;
  actualizarNotas: (
    cedula: string,
    notas: Pick<Estudiante, "nota1" | "nota2" | "nota3" | "nota4">
  ) => Promise<void>;
}

const EstudiantesContext = createContext<EstudiantesContextType | undefined>(undefined);

export function EstudiantesProvider({ children }: { children: ReactNode }) {
  const agregarEstudiante = async (
    nuevo: Omit<Estudiante, "nota1" | "nota2" | "nota3" | "nota4" | "definitiva">
  ) => {
    await apiRegistrar(nuevo);
  };

  const buscarEstudiante = async (
    cedula: string,
    nombre: string
  ): Promise<Estudiante | null> => {
    try {
      return await apiBuscar(cedula, nombre);
    } catch {
      return null;
    }
  };

  const actualizarNotas = async (
    cedula: string,
    notas: Pick<Estudiante, "nota1" | "nota2" | "nota3" | "nota4">
  ) => {
    await apiActualizar(cedula, notas);
  };

  return (
    <EstudiantesContext.Provider
      value={{ agregarEstudiante, buscarEstudiante, actualizarNotas }}
    >
      {children}
    </EstudiantesContext.Provider>
  );
}

export function useEstudiantes() {
  const ctx = useContext(EstudiantesContext);
  if (!ctx) throw new Error("useEstudiantes debe usarse dentro de EstudiantesProvider");
  return ctx;
}
