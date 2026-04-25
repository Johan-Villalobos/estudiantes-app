import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Estudiante } from "../context/EstudiantesContext";
import { Colors } from "../constants/Colors";

interface Props {
  estudiante: Estudiante;
}

export default function InfoCard({ estudiante }: Props) {
  const row = (label: string, value: string | number | null) => (
    <View style={styles.row} key={label}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.value}>{value ?? "—"}</Text>
    </View>
  );

  return (
    <View style={styles.card}>
      {row("Materia", estudiante.materia)}
      {row("Nota 1", estudiante.nota1)}
      {row("Nota 2", estudiante.nota2)}
      {row("Nota 3", estudiante.nota3)}
      {row("Nota 4", estudiante.nota4)}
      <View style={[styles.row, styles.definitiva]}>
        <Text style={[styles.label, { color: Colors.primaryDark }]}>Definitiva:</Text>
        <Text style={[styles.value, { color: Colors.primaryDark, fontWeight: "800" }]}>
          {estudiante.definitiva ?? "—"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  definitiva: {
    borderBottomWidth: 0,
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: Colors.primary + "33",
  },
  label: {
    fontSize: 14,
    color: Colors.textMuted,
    fontWeight: "600",
  },
  value: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: "500",
  },
});
