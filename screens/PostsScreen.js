
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Button,
} from "react-native";

export default function PostsScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6a11cb" />
        <Text style={{ marginTop: 10, color: "gray" }}>Loading posts...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📄 Posts List</Text>

      {/* Navigate to Counter */}
      <View style={styles.counterButton}>
        <Button
          title="Go to Counter"
          color="#6a11cb"
          onPress={() => navigation.navigate("Counter")}
        />
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { post: item })}
            style={styles.card}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </TouchableOpacity>
        )}
        ListFooterComponent={<Text style={styles.footer}>— End of List —</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f6fc", padding: 15 },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#333",
  },
  counterButton: {
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 8, color: "#6a11cb" },
  body: { fontSize: 14, color: "#444", lineHeight: 20 },
  footer: {
    textAlign: "center",
    padding: 15,
    color: "gray",
    fontStyle: "italic",
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});
