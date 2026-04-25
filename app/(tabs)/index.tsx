// app/(tabs)/index.tsx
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
import InfoCard from "../../components/InfoCard";
import { Colors } from "../../constants/Colors";

export default function ConsultaScreen() {
  const { buscarEstudiante } = useEstudiantes();
  const [cedula, setCedula] = useState("");
  const [nombre, setNombre] = useState("");
  const [resultado, setResultado] = useState<Estudiante | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsultar = async () => {
    if (!cedula.trim() || !nombre.trim()) {
      Alert.alert("Campos requeridos", "Ingresa la cédula y el nombre.");
      return;
    }
    try {
      setLoading(true);
      const est = await buscarEstudiante(cedula, nombre);
      if (!est) {
        Alert.alert("No encontrado", "No existe un estudiante con esos datos.");
        setResultado(null);
      } else {
        setResultado(est);
      }
    } catch {
      Alert.alert("Error", "No se pudo realizar la consulta.");
      setResultado(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Consulta de Estudiante</Text>

        <View style={styles.card}>
          <InputField
            label="Cédula"
            value={cedula}
            onChangeText={setCedula}
            keyboardType="numeric"
            placeholder="Ej: 1234567890"
          />
          <InputField
            label="Nombre"
            value={nombre}
            onChangeText={setNombre}
            placeholder="Nombre completo"
          />
          {loading ? (
            <ActivityIndicator color={Colors.primary} style={{ marginTop: 16 }} />
          ) : (
            <AppButton title="Consultar" onPress={handleConsultar} style={{ marginTop: 4 }} />
          )}
        </View>

        {resultado && (
          <>
            <Text style={styles.subtitle}>Información académica</Text>
            <InfoCard estudiante={resultado} />
          </>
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
  subtitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.textMuted,
    marginTop: 20,
    textTransform: "uppercase",
    letterSpacing: 0.8,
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
