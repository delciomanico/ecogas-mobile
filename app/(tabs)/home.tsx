import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"

export default function HomeScreen() {
  const addToCart = (product: string) => {
    alert(`Adicionado ao carrinho: ${product}`)
    // Aqui você pode implementar a lógica de adicionar ao carrinho
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={["#2E8B57", "#228B22"]} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Olá, Delcio Manico!</Text>
            <Text style={styles.subGreeting}>O que você precisa hoje?</Text>
          </View>
          <View style={styles.pointsContainer}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.points}>250 pts</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Promo Banner */}
        <LinearGradient colors={["#FF6B35", "#FF8C42"]} style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>1ª Recarga 50% OFF</Text>
            <Text style={styles.promoSubtitle}>Válido para novos clientes</Text>
          </View>
          <Ionicons name="flame" size={40} color="#FFFFFF" />
        </LinearGradient>

        {/* Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nossos Produtos</Text>

          <View style={styles.productCard}>
            <Image
              source={require("../../assets/images/botijao-13kg.png")}
              style={styles.productImage}
              resizeMode="contain"
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>Botijão 6kg</Text>
              <Text style={styles.productDescription}>Biogás purificado de alta qualidade</Text>
              <View style={styles.productDetails}>
                <View style={styles.rating}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.ratingText}>4.8</Text>
                </View>
                <Text style={styles.deliveryTime}>• 30-45 min</Text>
              </View>
            </View>
            <View style={styles.productPrice}>
              <Text style={styles.price}>2000kz</Text>
              <TouchableOpacity style={styles.addButton} onPress={() => addToCart("Botijão 6kg")}>
                <Ionicons name="add" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.productCard}>
            <Image
              source={require("../../assets/images/botijao-13kg.png")}
              style={styles.productImage}
              resizeMode="contain"
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>Botijão 13kg</Text>
              <Text style={styles.productDescription}>Ideal para famílias grandes</Text>
              <View style={styles.productDetails}>
                <View style={styles.rating}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.ratingText}>4.9</Text>
                </View>
                <Text style={styles.deliveryTime}>• 30-45 min</Text>
              </View>
            </View>
            <View style={styles.productPrice}>
              <Text style={styles.price}>2500kz</Text>
              <TouchableOpacity style={styles.addButton} onPress={() => addToCart("Botijão 13kg")}>
                <Ionicons name="add" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Subscription Banner */}
        <View style={styles.subscriptionBanner}>
          <View style={styles.subscriptionContent}>
            <Ionicons name="refresh" size={24} color="#2E8B57" />
            <View style={styles.subscriptionText}>
              <Text style={styles.subscriptionTitle}>Assinatura Mensal</Text>
              <Text style={styles.subscriptionSubtitle}>Receba todo mês e ganhe 10% off</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.subscriptionButton}>
            <Text style={styles.subscriptionButtonText}>Assinar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  subGreeting: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.8,
  },
  pointsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  points: {
    color: "#FFFFFF",
    fontWeight: "bold",
    marginLeft: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  promoBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 30,
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.9,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    alignItems: "center",
  },
  productImage: {
    width: 80,
    height: 80,
    marginRight: 15,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  productDetails: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 4,
  },
  deliveryTime: {
    fontSize: 14,
    color: "#666",
    marginLeft: 8,
  },
  productPrice: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E8B57",
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#FF6B35",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  subscriptionBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F0F8F0",
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
  },
  subscriptionContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  subscriptionText: {
    marginLeft: 15,
  },
  subscriptionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E8B57",
  },
  subscriptionSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  subscriptionButton: {
    backgroundColor: "#2E8B57",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  subscriptionButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
})
