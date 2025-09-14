import { Tabs } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { Platform, View } from "react-native"


export default function TabLayout() {
  return (
    <View>
      <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2E8B57",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#E5E5E5",
          paddingTop: 8,
          paddingBottom: Platform.OS === "android" ? 10 : 0,
          height: Platform.OS === "android" ? 90 : 60,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Início",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Carrinho",
          tabBarIcon: ({ color, size }) => <Ionicons name="cart" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Pedidos",
          tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="delivery"
        options={{
          title: "Entregador",
          tabBarIcon: ({ color, size }) => <Ionicons name="bicycle" size={size} color={color} />,
        }}
      />
    </Tabs>
    </View>
  )
}

