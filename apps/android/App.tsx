import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

interface ServiceOrder {
  id: string;
  number: number;
  plate: string;
  vehicle: string;
  customer: string;
  status: string;
  location: string;
  totalAmount: number;
}

const API_URL = "http://10.0.2.2:3000/api/service-orders";

const fallbackOrders: ServiceOrder[] = [
  {
    id: "os-1042",
    number: 1042,
    plate: "ABC-1D23",
    vehicle: "Honda Civic 2020",
    customer: "Carlos Silva",
    status: "APPROVED",
    location: "REALIZANDO SERVIÇO",
    totalAmount: 1850,
  },
  {
    id: "os-1041",
    number: 1041,
    plate: "XYZ-9A87",
    vehicle: "VW Gol 2018",
    customer: "Maria Oliveira",
    status: "WAITING",
    location: "AGUARDANDO PEÇAS",
    totalAmount: 920,
  },
];

export default function App() {
  const [orders, setOrders] = useState<ServiceOrder[]>(fallbackOrders);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json.data)) {
          setOrders(json.data);
        }
      }
    } catch {
      // Mantém fallback local se o servidor web não estiver acessível
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>OficinaOS Mobile</Text>
          <Text style={styles.subtitle}>Ordens de Serviço no Pátio</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={loadOrders}>
          <Text style={styles.buttonText}>Atualizar</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator style={{ marginVertical: 12 }} color="#2563eb" />}

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.osNumber}>#{item.number}</Text>
              <Text style={styles.plate}>{item.plate}</Text>
            </View>
            <Text style={styles.vehicle}>{item.vehicle}</Text>
            <Text style={styles.customer}>Cliente: {item.customer}</Text>
            <View style={styles.footer}>
              <Text style={styles.badge}>{item.location}</Text>
              <Text style={styles.total}>R$ {item.totalAmount.toFixed(2)}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  title: { fontSize: 20, fontWeight: "700", color: "#2563eb" },
  subtitle: { fontSize: 12, color: "#64748b", marginTop: 2 },
  button: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: { color: "#ffffff", fontWeight: "600", fontSize: 13 },
  list: { padding: 16, gap: 12 },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  osNumber: { fontWeight: "700", color: "#2563eb", fontSize: 14 },
  plate: {
    fontFamily: "monospace",
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  vehicle: { fontSize: 16, fontWeight: "600", color: "#0f172a" },
  customer: { fontSize: 13, color: "#475569", marginTop: 2 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  badge: {
    fontSize: 11,
    fontWeight: "700",
    color: "#334155",
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  total: { fontSize: 14, fontWeight: "700", color: "#0f172a" },
});
