import { createDrawerNavigator } from "@react-navigation/drawer";
import {
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native"; // الـ Tree المُنقذة هنا
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";
import "react-native-gesture-handler";
import { Provider, useSelector } from "react-redux";
import { store } from "../redux/store";

import ContactScreen from "../screens/ContactScreen";
import FavoriteScreen from "../screens/FavoriteScreen";
import MovieDetailsScreen from "../screens/MovieDetailsScreen";
import MoviesScreen from "../screens/MoviesScreen";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

// 1️⃣ الـ Badge الحركي للأفلام المفضلة في الهيدر
function FavoriteBadge({ navigation }) {
  const favoriteCount = useSelector(
    (state) => state.favorites.favoriteItems.length,
  );
  return (
    <TouchableOpacity
      style={{ marginRight: 15, flexDirection: "row", alignItems: "center" }}
      onPress={() => navigation.navigate("FavoritesPage")}
    >
      <Text style={{ fontSize: 20 }}>⭐</Text>
      {favoriteCount > 0 && (
        <View
          style={{
            position: "absolute",
            right: -6,
            top: -6,
            backgroundColor: "#e74c3c",
            borderRadius: 8,
            width: 16,
            height: 16,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 10, fontWeight: "bold" }}>
            {favoriteCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// 2️⃣ الـ Stack Navigator الخاص بالأفلام والصفحات الفرعية
function MoviesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MoviesList"
        component={MoviesScreen}
        options={({ navigation }) => ({
          title: "Popular Movies",
          headerStyle: { backgroundColor: "#1a1a1a" },
          headerTintColor: "#fff",
          headerRight: () => <FavoriteBadge navigation={navigation} />,
        })}
      />
      <Stack.Screen
        name="MovieDetails"
        component={MovieDetailsScreen}
        options={{
          title: "Movie Details",
          headerStyle: { backgroundColor: "#1a1a1a" },
          headerTintColor: "#fff",
        }}
      />
      <Stack.Screen
        name="FavoritesPage"
        component={FavoriteScreen}
        options={{
          title: "My Favorites",
          headerStyle: { backgroundColor: "#1a1a1a" },
          headerTintColor: "#fff",
        }}
      />
    </Stack.Navigator>
  );
}

// 3️⃣ الـ Drawer الرئيسي (شايل الـ Stack وجواه القائمة الجانبية)
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Movies"
      screenOptions={{
        drawerStyle: { backgroundColor: "#1a1a1a", width: 240 },
        drawerActiveTintColor: "#fff",
        drawerInactiveTintColor: "#aaa",
        headerShown: false, // بنقفل هيدر الـ Drawer عشان نعتمد على هيدر الـ Stack النظيف
      }}
    >
      <Drawer.Screen name="Movies" component={MoviesStack} />
      <Drawer.Screen
        name="Contact Us"
        component={ContactScreen}
        options={{
          headerShown: true, // بنفتح الهيدر هنا بس عشان شاشة الاتصال معندهاش Stack مستقل
          headerStyle: { backgroundColor: "#1a1a1a" },
          headerTintColor: "#fff",
        }}
      />
    </Drawer.Navigator>
  );
}

// 4️⃣ الـ Export الرئيسي المقفل بالعزل والـ Provider غصب عن الـ Expo Router
export default function App() {
  return (
    <Provider store={store}>
      <NavigationIndependentTree>
        <NavigationContainer>
          <DrawerNavigator />
        </NavigationContainer>
      </NavigationIndependentTree>
    </Provider>
  );
}
