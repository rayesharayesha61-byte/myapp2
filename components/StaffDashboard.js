
import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  Dimensions
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function StaffDashboard({
  onProfile,
  onOrder,
  onMenu,
  onDashboard,
  onTableSelect,
  tableAmounts
}) {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const orders = [1, 2, 3, 4, 5, 6].map((tableNo) => ({
    id: tableNo,
    table: tableNo,
    bill: tableAmounts[tableNo] || 0,
    status: tableAmounts[tableNo] ? "Occupied" : "Empty",
    color: tableAmounts[tableNo] ? "#E0A028" : "#9E9E9E"
  }));

  const parcelBill = tableAmounts.parcel || 0;

  //  Slider images
  const sliderImages = [
    require("../assets/slider1.jpg"),
    require("../assets/slider2.jpg"),
    require("../assets/slider3.jpg"),
    require("../assets/slider4.jpg")
  ];


  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        currentIndex === sliderImages.length - 1 ? 0 : currentIndex + 1;

      sliderRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true
      });

      setCurrentIndex(nextIndex);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <ImageBackground
      source={require("../assets/bg_dashboard.jpg")}
      style={styles.bg}
    >
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Hello, Staff!</Text>
          <Ionicons name="notifications-outline" size={22} color="#FFF" />
        </View>

       <FlatList
  ref={sliderRef}
  data={sliderImages}
  horizontal
  pagingEnabled
  snapToInterval={width}
  decelerationRate="fast"
  showsHorizontalScrollIndicator={false}
  style={{marginTop:10}}
  keyExtractor={(_, index) => index.toString()}
  renderItem={({ item }) => (
    <Image source={item} style={styles.sliderImage} />
  )}
/>

        {/* PARCEL CARD */}
        <TouchableOpacity
          style={[styles.card, styles.parcelCard]}
          onPress={() => onTableSelect("parcel")}
        >
          <View style={styles.row}>
            <Text style={styles.table}>Parcel / Takeaway</Text>
            <Text style={styles.bill}>₹{parcelBill}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.today}>No table · Quick order</Text>
            <View style={[styles.statusBtn, { backgroundColor: "#2E7D32" }]}>
              <Text style={styles.statusText}>
                {parcelBill ? "Active" : "New"}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* TABLE LIST */}
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => onTableSelect(item.table)}
            >
              <View style={styles.row}>
                <Text style={styles.table}>Table {item.table}</Text>
                <Text style={styles.bill}>₹{item.bill}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.today}>Today ₹{item.bill}</Text>
                <View
                  style={[styles.statusBtn, { backgroundColor: item.color }]}
                >
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* BOTTOM NAV */}
        <View style={styles.bottomNav}>
          <TouchableOpacity onPress={onDashboard}>
            <Ionicons name="home" size={25} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onOrder}>
            <Ionicons name="receipt-outline" size={25} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onMenu}>
            <Ionicons name="restaurant" size={25} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onProfile}>
            <Ionicons name="person" size={25} color="#fff" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  container: {
    flex: 1,
    backgroundColor: "rgba(255,248,240,0.95)"
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 24,
    backgroundColor: "#550000",
    
  },

  headerText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold"
  },

  sliderImage: {
  width: width,
  height: 400,
  resizeMode: "cover",
  borderRadius: 0
},

  card: {
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 14,
    borderRadius: 12,
    elevation: 3,
      borderWidth: 3,
     borderColor: "#B8892E"
  },

  parcelCard: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#B8892E"
  },

  row: {
    flexDirection:"row",
    justifyContent: "space-between",
    marginVertical: 4
  },

  table: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#550000"
  },

  bill: { fontSize: 14, color: "#333" },
  today: { fontSize: 12, color: "#777" },

  statusBtn: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12
  },

  statusText: {
    fontSize: 11,
    color: "#fff"
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#550000",
    padding:15,
   
  }
});