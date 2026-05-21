import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function MovieDetailsScreen({ route, navigation }) {
  const { movieId } = route.params;
  const dispatch = useDispatch();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const isFavorite = useSelector((state) =>
    state.favorites.favoriteItems.some((item) => item.id === movieId),
  );

  useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${movieId}`)
      .then((res) => res.json())
      .then(setMovie)
      .catch(console.log)
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="red" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>No movie found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: movie.image?.original }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{movie.name}</Text>

        <Text style={styles.meta}>⭐ {movie.rating?.average || "N/A"}</Text>

        {/* ❤️ Favorite Button */}
        <TouchableOpacity
          style={[styles.btn, isFavorite && { backgroundColor: "#e74c3c" }]}
          onPress={() =>
            dispatch(
              toggleFavorite({
                id: movie.id,
                title: movie.name,
                image: movie.image?.medium,
                rating: movie.rating?.average,
              }),
            )
          }
        >
          <Text style={styles.btnText}>
            {isFavorite ? "❤️ Remove" : "🤍 Favorite"}
          </Text>
        </TouchableOpacity>

        {/* ⬅ Back */}
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "#333" }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: "100%", height: 300 },
  content: { padding: 15 },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  meta: { color: "#aaa", marginVertical: 10 },

  btn: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#f1c40f",
    alignItems: "center",
    marginVertical: 5,
  },

  btnText: { fontWeight: "bold" },
});
