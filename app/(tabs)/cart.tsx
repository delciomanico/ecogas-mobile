import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: any
}

export default function CartScreen() {
  const cartItems: CartItem[] = [
    {
      id: "1",
      name: "Botijão 6kg",
      price: 2000,
      quantity: 2,
      image: require("../../assets/images/botijao-13kg.png"),
    },
    {
      id: "2",
      name: "Botijão 13kg",
      price: 2500,
      quantity: 1,
      image: require("../../assets/images/botijao-13kg.png"),
    },
  ]

  const updateQuantity = (id: string, change: number) => {
    console.log(`Atualizando quantidade do item ${id}: ${change}`)
    // Aqui você implementaria a lógica de atualizar quantidade
  }

  const removeItem = (id: string) => {
    console.log(`Removendo item ${id}`)
    // Aqui você implementaria a lógica de remover item
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = 500
  const total = subtotal + deliveryFee

  const proceedToCheckout = () => {
    console.log("Prosseguindo para checkout")
    // Aqui você implementaria a navegação para checkout
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Carrinho</Text>
        <Text style={styles.itemCount}>{cartItems.length} itens</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {cartItems.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={item.image} style={styles.itemImage} resizeMode="contain" />

            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.price.toFixed(0)}kz</Text>

              <View style={styles.quantityContainer}>
                <TouchableOpacity style={styles.quantityButton} onPress={() => updateQuantity(item.id, -1)}>
                  <Ionicons name="remove" size={16} color="#666" />
                </TouchableOpacity>

                <Text style={styles.quantity}>{item.quantity}</Text>

                <TouchableOpacity style={styles.quantityButton} onPress={() => updateQuantity(item.id, 1)}>
                  <Ionicons name="add" size={16} color="#666" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.itemActions}>
              <Text style={styles.itemTotal}>{(item.price * item.quantity).toFixed(0)}kz</Text>
              <TouchableOpacity style={styles.removeButton} onPress={() => removeItem(item.id)}>
                <Ionicons name="trash-outline" size={20} color="#FF6B35" />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Delivery Options */}
        <View style={styles.deliverySection}>
          <Text style={styles.sectionTitle}>Opções de Entrega</Text>

          <View style={styles.deliveryOption}>
            <View style={styles.deliveryInfo}>
              <Ionicons name="bicycle" size={20} color="#2E8B57" />
              <View style={styles.deliveryText}>
                <Text style={styles.deliveryTitle}>Entrega Padrão</Text>
                <Text style={styles.deliveryTime}>30-45 minutos</Text>
              </View>
            </View>
            <Text style={styles.deliveryPrice}>{deliveryFee.toFixed(0)}kz</Text>
          </View>
        </View>

        {/* Payment Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Resumo do Pedido</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{subtotal.toFixed(0)}kz</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Taxa de entrega</Text>
            <Text style={styles.summaryValue}>{deliveryFee.toFixed(0)}kz</Text>
          </View>

          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{total.toFixed(0)}kz</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.checkoutContainer}>
        <LinearGradient colors={["#2E8B57", "#228B22"]} style={styles.checkoutButton}>
          <TouchableOpacity style={styles.checkoutButtonInner} onPress={proceedToCheckout}>
            <Text style={styles.checkoutButtonText}>Finalizar Pedido</Text>
            <Text style={styles.checkoutButtonPrice}>{total.toFixed(0)}kz</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  itemCount: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  cartItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginTop: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    alignItems: "center",
  },
  itemImage: {
    width: 60,
    height: 60,
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: "#2E8B57",
    fontWeight: "600",
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
  },
  quantity: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 15,
  },
  itemActions: {
    alignItems: "flex-end",
  },
  itemTotal: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E8B57",
    marginBottom: 10,
  },
  removeButton: {
    padding: 5,
  },
  deliverySection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  deliveryOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deliveryInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  deliveryText: {
    marginLeft: 12,
  },
  deliveryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  deliveryTime: {
    fontSize: 14,
    color: "#666",
  },
  deliveryPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E8B57",
  },
  summarySection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginTop: 15,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#666",
  },
  summaryValue: {
    fontSize: 16,
    color: "#333",
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
    paddingTop: 15,
    marginTop: 10,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E8B57",
  },
  checkoutContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
  },
  checkoutButton: {
    borderRadius: 15,
    marginTop: 15,
  },
  checkoutButtonInner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 25,
  },
  checkoutButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  checkoutButtonPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
})
