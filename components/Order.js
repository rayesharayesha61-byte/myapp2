
import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const GST_PERCENT = 5;

export default function Order({
  ordersByTable,
  setOrdersByTable,
  setTableAmounts,
  onBack
}) {

  // 🔥 SHOW ONLY ACTIVE ORDERS
  // const allOrders = Object.keys(ordersByTable).flatMap(tableNo =>
  //   ordersByTable[tableNo]
  //     .filter(order => order.status !== "Completed")
  //     .map((order, index) => ({
  //       id: `${tableNo}-${index}`,
  //       tableNo,
  //       index,
  //       bill: order.total,
  //       items: order.items.map(i => `${i.qty}x ${i.name}`).join("\n")
  //     }))
  // );
const allOrders = Object.keys(ordersByTable).flatMap(tableNo =>
  ordersByTable[tableNo]
    .map((order, realIndex) => ({
      order,
      realIndex
    }))
    .filter(o => o.order.status !== "Completed")
    .map(({ order, realIndex }) => ({
      id: `${tableNo}-${realIndex}`,
      tableNo,
      index: realIndex,              // ✅ ORIGINAL INDEX
      bill: order.total,
      items: order.items.map(i => `${i.qty}x ${i.name}`).join("\n")
    }))
);
  // 💰 PAY CLICK
  const handlePay = (tableNo, index, bill) => {
    const gst = (bill * GST_PERCENT) / 100;
    const total = bill + gst;

    Alert.alert(
      "Payment",
      `Bill: ₹${bill}\nGST (${GST_PERCENT}%): ₹${gst.toFixed(
        2
      )}\n\nTotal: ₹${total.toFixed(2)}`,
      [
        {
          text: "💵 Cash",
          onPress: () => completePayment(tableNo, index)
        },
        {
          text: "📱 QR Code",
          onPress: () => completePayment(tableNo, index)
        },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  // ✅ COMPLETE PAYMENT
  const completePayment = (tableNo, index) => {
    setOrdersByTable(prev => {
      const updated = [...prev[tableNo]];
      updated[index] = { ...updated[index], status: "Completed" };
      return { ...prev, [tableNo]: updated };
    });

    setTableAmounts(prev => ({
      ...prev,
      [tableNo]: 0
    }));

    Alert.alert("✅ Payment Successful", "Order closed & table cleared");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Orders</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
  data={allOrders}
  keyExtractor={item => item.id}
  keyboardShouldPersistTaps="handled"   
  ListEmptyComponent={
    <Text style={styles.emptyText}>No active orders</Text>
  }
  renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.tableText}>
                Table {item.tableNo}
              </Text>
              <Text style={styles.bill}>₹{item.bill}</Text>
            </View>

            <Text style={styles.items}>{item.items}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.payBtn}
                onPress={() =>
                  handlePay(
                    item.tableNo,
                    item.index,
                    item.bill
                  )
                }
              >
                <Ionicons
                  name="cash-outline"
                  size={16}
                  color="#FFF"
                />
                <Text style={styles.btnText}>PAY</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7EFE7",
    padding: 16
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#7A1E1E",
    padding: 14,
    borderRadius: 6,
    marginBottom: 16
  },
  headerTitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700"
  },
  card: {
    backgroundColor: "#FFF9F4",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  tableText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4B1D1D"
  },
  bill: {
    fontSize: 18,
    fontWeight: "700",
    color: "#B8892E"
  },
  items: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: "#4A2A2A"
  },
  actionRow: {
    marginTop: 12,
    alignItems: "flex-end"
  },
  payBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#2E7D32",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18
  },
  btnText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 12
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#8C6B5A"
  }
});