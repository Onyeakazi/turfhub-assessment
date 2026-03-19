import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const positions = ["Goalkeeper", "Defender", "Midfielder", "Forward"];

export default function PositionSelector({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      {positions.map((pos) => (
        <TouchableOpacity
          key={pos}
          style={[
            styles.chip,
            selected === pos && styles.activeChip,
          ]}
          onPress={() => onSelect(pos)}
        >
          <Text
            style={[
              styles.text,
              selected === pos && styles.activeText,
            ]}
          >
            {pos}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },
  activeChip: {
    backgroundColor: "#4CAF50",
  },
  text: {
    fontSize: 13,
    color: "#333",
  },
  activeText: {
    color: "#fff",
    fontWeight: "600",
  },
});