import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { setCards, removeCard, clearCards } from "../../redux/cardsSlice";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";

const PayInfoPage = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const cards = useSelector((state) => state.cards.list);
  const [loading, setLoading] = useState(false);

  // Sayfa açılınca Firestore’dan kartları getir
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const snap = await getDocs(collection(db, "cards"));
        const cardsData = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        dispatch(setCards(cardsData));
      } catch (e) {
        console.log("Kartları getirirken hata:", e);
      }
    };
    fetchCards();
  }, [dispatch]);

  // Tek kart sil
  const handleDeleteCard = async (cardId) => {
    try {
      setLoading(true);
      await deleteDoc(doc(db, "cards", cardId));
      dispatch(removeCard(cardId));
      Alert.alert("Başarılı", "Kart silindi.");
    } catch (e) {
      console.log("Kart silme hatası:", e);
      Alert.alert("Hata", "Kart silinirken sorun oluştu.");
    } finally {
      setLoading(false);
    }
  };

  // Tüm kartları sil
  const handleDeleteAll = async () => {
    try {
      setLoading(true);
      const snap = await getDocs(collection(db, "cards"));
      for (const d of snap.docs) {
        await deleteDoc(d.ref);
      }
      dispatch(clearCards());
      Alert.alert("Başarılı", "Tüm kartlar silindi.");
    } catch (e) {
      console.log("Tüm kartları silme hatası:", e);
      Alert.alert("Hata", "Kartlar silinirken sorun oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.cardText}>{item.name}</Text>
        <Text style={styles.subText}>
          {item.number} • {item.expiry}
        </Text>
        <Text style={styles.subText}>Tutar: {item.amount} ₺</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteCard(item.id)}
        disabled={loading}
      >
        <Text style={styles.deleteButtonText}>Sil</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ödeme Bilgilerim</Text>
      </View>

      {/* İçerik */}
      {cards.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Kayıtlı kartınız bulunmamaktadır.
          </Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("AddCard")}
          >
            <Text style={styles.addButtonText}>Kart Ekle</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <FlatList
            data={cards}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
          />

          <TouchableOpacity
            style={styles.deleteAllButton}
            onPress={handleDeleteAll}
            disabled={loading}
          >
            <Text style={styles.deleteAllButtonText}>Tümünü Sil</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default PayInfoPage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },

  header: {
    width: "100%",
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: "white",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  headerTitle: {
    marginLeft: 10,
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    marginBottom: 20,
    color: "black",
  },
  addButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "white",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 6,
  },
  addButtonText: {
    fontWeight: "bold",
    fontSize: 15,
    color: "black",
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    margin: 10,
    borderRadius: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardText: { fontSize: 16, fontWeight: "bold" },
  subText: { fontSize: 13, color: "gray", marginTop: 3 },
  deleteButton: {
    backgroundColor: "red",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteButtonText: { color: "white", fontWeight: "bold" },

  deleteAllButton: {
    margin: 20,
    backgroundColor: "black",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
  },
  deleteAllButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
