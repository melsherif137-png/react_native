import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function FavoriteScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const favorites = useSelector((state) => state.favorites.favoriteItems) || [];

  if (favorites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>No Favorites Yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Left clickable area */}
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.left}
              onPress={() =>
                navigation.navigate("MovieDetails", {
                  movieId: item.id,
                })
              }
            >
              <Image
                source={{
                  uri: item.image || "https://via.placeholder.com/150",
                }}
                style={styles.image}
              />

              <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>

                <Text style={styles.rating}>⭐ {item.rating || "N/A"}</Text>
              </View>
            </TouchableOpacity>

            {/* Remove button */}
            <TouchableOpacity
              style={styles.removeBtn}
              activeOpacity={0.7}
              onPress={() => dispatch(toggleFavorite(item))}
            >
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 12,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: "#777",
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#1e1e1e",
    marginBottom: 12,
    borderRadius: 14,
    overflow: "hidden",

    // shadow (iOS + Android)
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  left: {
    flexDirection: "row",
    flex: 1,
    padding: 10,
    alignItems: "center",
  },

  image: {
    width: 60,
    height: 90,
    borderRadius: 10,
  },

  info: {
    marginLeft: 12,
    flex: 1,
  },

  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    marginBottom: 4,
  },

  rating: {
    color: "#f1c40f",
    fontSize: 13,
  },

  removeBtn: {
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2a2a2a",
  },

  removeText: {
    color: "#ff4d4d",
    fontSize: 18,
    fontWeight: "bold",
  },
});
