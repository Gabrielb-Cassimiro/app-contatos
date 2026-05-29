import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import ContactCard from "../components/ContactCard";
import { supabase } from "../lib/supabase";

type Contact = {
  id: string;
  name: string;
  email: string;
};

export default function HomeScreen() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllContacts();
  }, []);

  const fetchAllContacts = async () => {
    // Busca da JSONPlaceholder
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const apiData = await response.json();
    const apiContacts = apiData.map((item: any) => ({
      id: `api-${item.id}`,
      name: item.name,
      email: item.email,
    }));

    // Busca do Supabase
    const { data: supabaseData } = await supabase
      .from("contacts")
      .select("*");
    const supabaseContacts = (supabaseData ?? []).map((item: any) => ({
      id: `sb-${item.id}`,
      name: item.name,
      email: item.email,
    }));

    // Junta as duas listas
    setContacts([...apiContacts, ...supabaseContacts]);
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button title="Adicionar Contato" onPress={() => router.push("/add-contact")} />
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ContactCard name={item.name} email={item.email} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
});