import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { supabase } from "../lib/supabase";

export default function AddContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSave = async () => {
    console.log("handleSave chamado", { name, email });
    
    if (!name || !email) {
      Alert.alert("Preencha todos os campos");
      return;
    }
  
    const { data, error } = await supabase
  .from("contacts")
  .insert([{ name, email }]);

console.log("Status completo:", JSON.stringify({ data, error }, null, 2));
  
    if (error) {
      Alert.alert("Erro ao salvar", error.message);
      return;
    }
  
    Alert.alert("Contato salvo!");
    router.back();
  };  

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Digite o nome"
      />
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Digite o e-mail"
        keyboardType="email-address"
      />
      <Button title="Salvar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  label: { fontSize: 14, fontWeight: "bold", marginBottom: 4 },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});