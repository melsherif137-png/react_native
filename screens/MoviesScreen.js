import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function MoviesScreen() {
  const navigation = useNavigation();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => setMovies(data.slice(0, 20)))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="red" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("MovieDetails", {
                movieId: item.id,
              })
            }
          >
            <Image source={{ uri: item.image?.medium }} style={styles.image} />

            <Text style={styles.title} numberOfLines={1}>
              {item.name}
            </Text>

            <Text style={styles.rating}>
              ⭐ {item.rating?.average || "N/A"}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 6 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    overflow: "hidden",
  },
  image: { width: "100%", height: 260 },
  title: { color: "#fff", padding: 6, fontWeight: "bold" },
  rating: { color: "#f1c40f", paddingLeft: 6, paddingBottom: 6 },
});
