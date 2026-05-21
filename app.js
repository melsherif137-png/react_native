import { createDrawerNavigator } from "@react-navigation/drawer";
import {
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";
import "react-native-gesture-handler";

// 💡 استيراد Redux Provider والـ Store
import { Provider, useSelector } from "react-redux";
import { store } from "../redux/store"; // تأكد من صحة المسار حسب مكان الفولدر

import ContactScreen from "./screens/ContactScreen";
import FavoriteScreen from "./screens/FavoriteScreen"; // الشاشة الجديدة
import MovieDetailsScreen from "./screens/MovieDetailsScreen";
import MoviesScreen from "./screens/MoviesScreen";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

// مكون أيقونة العداد المفضل ليظهر في الـ Header
function FavoriteBadge({ navigation }) {
  // جلب عدد الأفلام المفضلة من الـ Store حركياً
  const favoriteCount = useSelector(
    (state) => state.favorites.favoriteItems.length,
  );

  return (
    <TouchableOpacity
      style={{ marginRight: 15, flexDirection: "row", alignItems: "center" }}
      onPress={() => navigation.navigate("FavoritesPage")} // الانتقال لصفحة المفضلة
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
          // 💡 السطر المطلوب في اللاب: عرض الـ Badge فوق على اليمين في الصفحة الرئيسية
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
      {/* صفحة عرض المفضلة داخل الـ Stack لتسهيل الملاحة */}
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

export default function App() {
  return (
    // 💡 تغليف التطبيق بالـ Provider هنا
    <Provider store={store}>
      <NavigationIndependentTree>
        <NavigationContainer>
          <Drawer.Navigator
            initialRouteName="Movies"
            screenOptions={{
              drawerStyle: { backgroundColor: "#1a1a1a", width: 240 },
              drawerActiveTintColor: "#fff",
              drawerInactiveTintColor: "#aaa",
              headerShown: false, // نخفيه هنا لأن الـ Stack هو اللي هيعرض الـ Header بالأزرار
            }}
          >
            <Drawer.Screen name="Movies" component={MoviesStack} />
            <Drawer.Screen
              name="Contact Us"
              component={ContactScreen}
              options={{
                headerShown: true,
                headerStyle: { backgroundColor: "#1a1a1a" },
                headerTintColor: "#fff",
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </NavigationIndependentTree>
    </Provider>
  );
}
