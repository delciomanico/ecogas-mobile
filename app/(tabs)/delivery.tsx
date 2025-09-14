import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"

export default function DeliveryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={["#2E8B57", "#228B22"]} style={styles.header}>
        <Text style={styles.headerTitle}>Painel do Entregador</Text>
        <Text style={styles.headerSubtitle}>Bem-vindo, Delcio Manico!</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12.500Kz</Text>
            <Text style={styles.statLabel}>Ganhos Hoje</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Entregas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>4.9</Text>
            <Text style={styles.statLabel}>Avaliação</Text>
          </View>
        </View>

        {/* Available Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pedidos Disponíveis</Text>

          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>#1234</Text>
              <Text style={styles.orderValue}>8000Kz</Text>
            </View>
            <View style={styles.orderInfo}>
              <View style={styles.orderDetail}>
                <Ionicons name="location" size={16} color="#666" />
                <Text style={styles.orderText}>Capalanga - rua do hospital</Text>
              </View>
              <View style={styles.orderDetail}>
                <Ionicons name="time" size={16} color="#666" />
                <Text style={styles.orderText}>2.5 km • 8 min</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.acceptButton}>
              <Text style={styles.acceptButtonText}>Aceitar Pedido</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>#1235</Text>
              <Text style={styles.orderValue}>4000Kz</Text>
            </View>
            <View style={styles.orderInfo}>
              <View style={styles.orderDetail}>
                <Ionicons name="location" size={16} color="#666" />
                <Text style={styles.orderText}>Zango 1- rua da policia</Text>
              </View>
              <View style={styles.orderDetail}>
                <Ionicons name="time" size={16} color="#666" />
                <Text style={styles.orderText}>1.8 km • 6 min</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.acceptButton}>
              <Text style={styles.acceptButtonText}>Aceitar Pedido</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="map" size={24} color="#2E8B57" />
            <Text style={styles.actionText}>Ver Rotas Otimizadas</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="cash" size={24} color="#2E8B57" />
            <Text style={styles.actionText}>Histórico de Ganhos</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="settings" size={24} color="#2E8B57" />
            <Text style={styles.actionText}>Configurações</Text>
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
      paddingTop: 40,
      paddingBottom: 30,
      paddingHorizontal: 20,
    },
  headerTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#FFFFFF",
      marginBottom: 5,
    },
  headerSubtitle: {
      fontSize: 16,
      color: "#FFFFFF",
      opacity: 0.8,
    },
  content: {
      flex: 1,
      paddingHorizontal: 20,
    },
  statsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 20,
      marginBottom: 30,
    },
  statCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: 10,
      padding: 15,
      alignItems: "center",
      flex: 1,
      marginHorizontal: 5,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
  statValue: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#2E8B57",
      marginBottom: 5,
    },
  statLabel: {
      fontSize: 12,
      color: "#666",
    },
  section: {
      marginBottom: 30,
    },
  sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 15,
    },
  orderCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: 10,
      padding: 15,
      marginBottom: 15,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
  orderHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10,
    },
  orderId: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#333",
    },
  orderValue: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#2E8B57",
    },
  orderInfo: {
      marginBottom: 15,
    },
  orderDetail: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 5,
    },
  orderText: {
      fontSize: 14,
      color: "#666",
      marginLeft: 8,
    },
  acceptButton: {
      backgroundColor: "#FF6B35",
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: "center",
    },
  acceptButtonText: {
      color: "#FFFFFF",
      fontWeight: "bold",
      fontSize: 16,
    },
  actionButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#FFFFFF",
      borderRadius: 10,
      padding: 15,
      marginBottom: 10,
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 1,
    },
  actionText: {
      fontSize: 16,
      color: "#333",
      marginLeft: 15,
    },
})

