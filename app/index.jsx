import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

import InputField from "./components/InputField";
import PositionSelector from "./components/PositionSelector";
import { usePlayerStore } from "../store/playerStore";

export default function RegisterScreen() {
  const router = useRouter();
  const { setPlayer } = usePlayerStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !position) return;

    setPlayer({ name, email, position });
    router.push("./confirmation");
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>TurfHub ⚽</Text>
      <Text style={styles.subtitle}>
        Join your next football session
      </Text>

      {/* CARD */}
      <View style={styles.card}>
        <InputField
          label="Full Name"
          placeholder="John Doe"
          value={name}
          onChangeText={setName}
        />

        <InputField
          label="Email"
          placeholder="example@email.com"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.sectionLabel}>
          Select Position
        </Text>

        <PositionSelector
          selected={position}
          onSelect={setPosition}
        />

        <TouchableOpacity
          style={[
            styles.button,
            (!name || !email || !position) && styles.disabled,
          ]}
          onPress={handleSubmit}
          disabled={!name || !email || !position}
        >
          <Text style={styles.buttonText}>
            Continue →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#4F46E5",
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
  },

  subtitle: {
    color: "#E0E7FF",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },

  sectionLabel: {
    marginBottom: 10,
    marginTop: 10,
    fontWeight: "600",
  },

  button: {
    marginTop: 15,
    backgroundColor: "#4F46E5",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  },

  disabled: {
    backgroundColor: "#A5B4FC",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});