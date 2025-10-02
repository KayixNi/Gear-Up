import { useState } from "react";
import { Alert, Dimensions, FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useGear } from "../../hooks/useGear";

const motorParts = [
  { id: "1", name: "Motorcycle Helmet", price: 120, image: "https://www.revzilla.com/product_images/2209/1032/alpinestars_supertech_r10_carbon_helmet_black_carbon_480x480.jpg" },
  { id: "2", name: "Brake Disc", price: 75, image: "https://i.ebayimg.com/images/g/N6wAAOSwaGJjh1VJ/s-l400.jpg" },
  { id: "3", name: "Motorcycle Gloves", price: 45, image: "https://revitsport.com/cdn/shop/files/060125115447_83598068085061910_0cd65e25-fb24-48dc-a0b1-ed086edb8fe9.jpg?v=1745550823" },
  { id: "4", name: "Riding Jacket", price: 150, image: "https://images-na.ssl-images-amazon.com/images/I/712fflwzDqL.jpg" },
  { id: "5", name: "Motorcycle Tire", price: 200, image: "https://image.made-in-china.com/202f0j00UIcquboWYkkG/High-Quality-Motor-Cross-Tire-Scooter-Tyre-Nice-Motorcycle-Tyre-with-250-17-275-17-3-00-14-Philippines-Motorcycle-Tire-Price-Motorcycle-Tyre.webp" },
  { id: "6", name: "LED Headlight", price: 60, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKvh93kbeJX-z5FyeL78dNqcRqlPjqRzqR2g&s" }
];

const numColumns = 2;
const { width } = Dimensions.get("window");
const itemWidth = width / numColumns - 20;

export default function Shop() {
  const { addToCart, placeOrder } = useGear();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  async function handleAddToCart() {
    if (!selectedItem) return;
    const res = await addToCart(selectedItem);
    if (res.success) {
      Alert.alert("Success", `${selectedItem.name} added to cart!`);
      setModalVisible(false);
    } else {
      Alert.alert("Error", res.message);
    }
  }

  async function handlePlaceOrder() {
    if (!selectedItem) return;
    const res = await placeOrder(selectedItem);
    if (res.success) {
      Alert.alert("Success", `${selectedItem.name} ordered!`);
      setModalVisible(false);
    } else {
      Alert.alert("Error", res.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gear Up</Text>

      <FlatList
        data={motorParts}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => { setSelectedItem(item); setModalVisible(true); }}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{selectedItem?.name}</Text>
            <Text style={styles.modalPrice}>${selectedItem?.price.toFixed(2)}</Text>
            <TouchableOpacity style={styles.modalButton} onPress={handleAddToCart}>
              <Text style={styles.modalButtonText}>Add to Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalButton, styles.orderButton]} onPress={handlePlaceOrder}>
              <Text style={styles.modalButtonText}>Order Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}>
              <Text style={[styles.modalButtonText, { color: "#333" }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a1a", padding: 10 },
  header: { fontSize: 24, fontWeight: "bold", color: "#1e90ff", textAlign: "center", marginVertical: 15 },
  card: { backgroundColor: "#2b2b2b", borderRadius: 15, margin: 5, width: itemWidth, alignItems: "center", padding: 10, shadowColor: "#000", shadowOpacity: 0.3, shadowOffset: { width: 0, height: 5 }, shadowRadius: 5, elevation: 5 },
  image: { width: "100%", height: 100, borderRadius: 10, marginBottom: 10 },
  name: { fontSize: 16, fontWeight: "bold", color: "#fff", marginBottom: 5, textAlign: "center" },
  price: { fontSize: 14, color: "#ffb74d", fontWeight: "600" },
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.6)" },
  modalCard: { width: "80%", backgroundColor: "#2b2b2b", borderRadius: 15, padding: 20, alignItems: "center" },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  modalPrice: { fontSize: 18, color: "#ffb74d", fontWeight: "600", marginBottom: 20 },
  modalButton: { width: "100%", padding: 12, borderRadius: 8, backgroundColor: "#1e90ff", alignItems: "center", marginBottom: 10 },
  modalButtonText: { color: "#fff", fontWeight: "600" },
  orderButton: { backgroundColor: "#ffb74d" },
  cancelButton: { backgroundColor: "#555" }
});
