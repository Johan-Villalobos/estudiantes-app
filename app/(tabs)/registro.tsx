// app/(tabs)/registro.tsx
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
import { useEstudiantes } from "../../context/EstudiantesContext";
import InputField from "../../components/InputField";
import AppButton from "../../components/AppButton";
import { Colors } from "../../constants/Colors";

const EMPTY = {
  cedula: "",
  nombre: "",
  correo: "",
  celular: "",
  materia: "",
};

export default function RegistroScreen() {
  const { agregarEstudiante } = useEstudiantes();
  const [form, setForm] = useState({ ...EMPTY });
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof EMPTY) => (val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleRegistrar = async () => {
    const { cedula, nombre, correo, celular, materia } = form;
    if (!cedula || !nombre || !correo || !celular || !materia) {
      Alert.alert("Campos requeridos", "Por favor completa todos los campos.");
      return;
    }
    try {
      setLoading(true);
      await agregarEstudiante({ cedula, nombre, correo, celular, materia });
      Alert.alert("✅ Registrado", `El estudiante ${nombre} fue registrado exitosamente.`);
      setForm({ ...EMPTY });
    } catch (e: any) {
      Alert.alert("Error", e.message ?? "No se pudo registrar el estudiante.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Registro de Estudiante</Text>

        <View style={styles.card}>
          <InputField label="Cédula" value={form.cedula} onChangeText={set("cedula")} keyboardType="numeric" placeholder="Ej: 1234567890" />
          <InputField label="Nombre" value={form.nombre} onChangeText={set("nombre")} placeholder="Nombre completo" />
          <InputField label="Correo" value={form.correo} onChangeText={set("correo")} keyboardType="email-address" autoCapitalize="none" placeholder="correo@ejemplo.com" />
          <InputField label="Celular" value={form.celular} onChangeText={set("celular")} keyboardType="phone-pad" placeholder="Ej: 3001234567" />
          <InputField label="Materia" value={form.materia} onChangeText={set("materia")} placeholder="Nombre de la materia" />

          {loading ? (
            <ActivityIndicator color={Colors.success} style={{ marginTop: 16 }} />
          ) : (
            <AppButton
              title="Registrar"
              onPress={handleRegistrar}
              color={Colors.success}
              style={{ marginTop: 8 }}
            />
          )}
        </View>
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
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
});
