import { View, TextInput, StyleSheet, Text } from "react-native";

export default function InputField({
  label,
  placeholder,
  value,
  onChangeText,
}) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
  },
  label: {
    marginBottom: 6,
    color: "#555",
    fontSize: 13,
  },
  input: {
    backgroundColor: "#F5F7FA",
    padding: 14,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
});