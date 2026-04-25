// app/(tabs)/notas.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { useEstudiantes, Estudiante } from "../../context/EstudiantesContext";
import InputField from "../../components/InputField";
import AppButton from "../../components/AppButton";
import { Colors } from "../../constants/Colors";

export default function NotasScreen() {
  const { buscarEstudiante, actualizarNotas } = useEstudiantes();

  const [cedula, setCedula] = useState("");
  const [nombre, setNombre] = useState("");
  const [estudiante, setEstudiante] = useState<Estudiante | null>(null);
  const [loadingBuscar, setLoadingBuscar] = useState(false);
  const [loadingGuardar, setLoadingGuardar] = useState(false);

  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [nota3, setNota3] = useState("");
  const [nota4, setNota4] = useState("");
  const [definitiva, setDefinitiva] = useState<number | null>(null);

  const handleConsultar = async () => {
    if (!cedula.trim() || !nombre.trim()) {
      Alert.alert("Campos requeridos", "Ingresa cédula y nombre.");
      return;
    }
    try {
      setLoadingBuscar(true);
      const est = await buscarEstudiante(cedula, nombre);
      if (!est) {
        Alert.alert("No encontrado", "Estudiante no registrado.");
        setEstudiante(null);
        return;
      }
      setEstudiante(est);
      setNota1(est.nota1?.toString() ?? "");
      setNota2(est.nota2?.toString() ?? "");
      setNota3(est.nota3?.toString() ?? "");
      setNota4(est.nota4?.toString() ?? "");
      setDefinitiva(est.definitiva);
    } catch {
      Alert.alert("Error", "No se pudo consultar el estudiante.");
    } finally {
      setLoadingBuscar(false);
    }
  };

  const parseNota = (val: string): number | null => {
    const n = parseFloat(val);
    return isNaN(n) ? null : Math.min(Math.max(n, 0), 10);
  };

  const handleGuardar = async () => {
    if (!estudiante) {
      Alert.alert("Sin estudiante", "Consulta primero un estudiante.");
      return;
    }
    const n1 = parseNota(nota1);
    const n2 = parseNota(nota2);
    const n3 = parseNota(nota3);
    const n4 = parseNota(nota4);

    if (n1 === null || n2 === null || n3 === null || n4 === null) {
      Alert.alert("Notas inválidas", "Ingresa las 4 notas correctamente (0-10).");
      return;
    }

    try {
      setLoadingGuardar(true);
      await actualizarNotas(estudiante.cedula, { nota1: n1, nota2: n2, nota3: n3, nota4: n4 });
      const def = parseFloat(((n1 + n2 + n3 + n4) / 4).toFixed(2));
      setDefinitiva(def);
      Alert.alert("✅ Guardado", `Notas guardadas. Definitiva: ${def}`);
    } catch (e: any) {
      Alert.alert("Error", e.message ?? "No se pudieron guardar las notas.");
    } finally {
      setLoadingGuardar(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Registro de Notas</Text>

        {/* Búsqueda */}
        <View style={styles.card}>
          <InputField label="Cédula" value={cedula} onChangeText={setCedula} keyboardType="numeric" placeholder="Ej: 1234567890" />
          <InputField label="Nombre" value={nombre} onChangeText={setNombre} placeholder="Nombre completo" />
          {loadingBuscar ? (
            <ActivityIndicator color={Colors.primary} style={{ marginTop: 16 }} />
          ) : (
            <AppButton title="Consultar" onPress={handleConsultar} style={{ marginTop: 4 }} />
          )}
        </View>

        {/* Notas */}
        {estudiante && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>{estudiante.materia}</Text>

            <InputField label="Nota 1" value={nota1} onChangeText={setNota1} keyboardType="decimal-pad" placeholder="0 - 10" />
            <InputField label="Nota 2" value={nota2} onChangeText={setNota2} keyboardType="decimal-pad" placeholder="0 - 10" />
            <InputField label="Nota 3" value={nota3} onChangeText={setNota3} keyboardType="decimal-pad" placeholder="0 - 10" />
            <InputField label="Nota 4" value={nota4} onChangeText={setNota4} keyboardType="decimal-pad" placeholder="0 - 10" />

            <View style={styles.row}>
              <View style={styles.badge}>
                <Text style={styles.badgeLabel}>Materia</Text>
                <Text style={styles.badgeVal}>{estudiante.materia.substring(0, 6)}</Text>
              </View>

              <View style={[styles.badge, definitiva !== null && {
                backgroundColor: definitiva >= 6 ? Colors.success + "22" : Colors.danger + "22",
                borderColor: definitiva >= 6 ? Colors.success : Colors.danger,
              }]}>
                <Text style={styles.badgeLabel}>Definitiva</Text>
                <Text style={[styles.badgeVal, {
                  color: definitiva !== null
                    ? definitiva >= 6 ? Colors.success : Colors.danger
                    : Colors.textMuted,
                }]}>
                  {definitiva ?? "—"}
                </Text>
              </View>

              {loadingGuardar ? (
                <ActivityIndicator color={Colors.warning} style={{ flex: 1, marginLeft: 8 }} />
              ) : (
                <AppButton
                  title="Guardar"
                  onPress={handleGuardar}
                  color={Colors.warning}
                  style={{ flex: 1, marginLeft: 8 }}
                />
              )}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  container: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.text,
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 16,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 8,
  },
  badge: {
    backgroundColor: Colors.bg,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: "center",
    minWidth: 68,
  },
  badgeLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  badgeVal: {
    fontSize: 15,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 2,
  },
});
