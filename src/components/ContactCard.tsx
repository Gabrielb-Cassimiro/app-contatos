import { StyleSheet, Text, View } from "react-native";

type Props = {
  name: string;
  email: string;
};

export default function ContactCard({ name, email }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 12, marginBottom: 10, borderRadius: 8 },
  name: { fontSize: 16, fontWeight: "bold" },
  email: { fontSize: 14, color: "#666" },
});