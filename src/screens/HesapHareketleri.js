import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  collection,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { AntDesign } from "@expo/vector-icons";

const HesapHareketleri = () => {
  const [transactions, setTransactions] = useState([]);
  const auth = getAuth();
  const db = getFirestore();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "users", user.uid, "transactions"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTransactions(list);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    const user = auth.currentUser;
    if (!user) return;

    Alert.alert("İşlem Sil", "Bu işlemi silmek istediğine emin misin?", [
      { text: "Vazgeç", style: "cancel" },
      {
        text: "Sil",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, "users", user.uid, "transactions", id));
          } catch (e) {
            Alert.alert("Hata", "İşlem silinirken sorun oluştu.");
          }
        },
      },
    ]);
  };

  const handleDeleteAll = async () => {
    const user = auth.currentUser;
    if (!user || transactions.length === 0) return;

    Alert.alert(
      "Tümünü Sil",
      "Tüm işlemler kalıcı olarak silinecek. Emin misin?",
      [
        { text: "Vazgeç", style: "cancel" },
        {
          text: "Hepsini Sil",
          style: "destructive",
          onPress: async () => {
            try {
              const snap = await getDocs(
                collection(db, "users", user.uid, "transactions")
              );
              const tasks = snap.docs.map((d) =>
                deleteDoc(doc(db, "users", user.uid, "transactions", d.id))
              );
              await Promise.all(tasks);
            } catch (e) {
              Alert.alert("Hata", "İşlemler silinirken sorun oluştu.");
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={styles.amount}>+ {item.amount} TL</Text>
        <Text style={styles.date}>
          {new Date(item.createdAt).toLocaleString()}
        </Text>
      </View>

      {/* Kırmızı X butonu */}
      <TouchableOpacity
        onPress={() => handleDelete(item.id)}
        style={styles.deleteIconBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <AntDesign name="closecircle" size={22} color="#D32F2F" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Başlık */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Son Hareketlerim</Text>
        </View>

        {transactions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Henüz hiçbir işlem yapmamışsınız :(
            </Text>
          </View>
        ) : (
          <>
            <FlatList
              data={transactions}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              contentContainerStyle={{ paddingBottom: 90 }}
            />

            {/* Hepsini Sil Butonu */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={styles.clearAllBtn}
                onPress={handleDeleteAll}
              >
                <Text style={styles.clearAllText}>Hepsini Sil</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default HesapHareketleri;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 60,
    justifyContent: "center",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  amount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "green",
  },
  date: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  deleteIconBtn: {
    marginLeft: 12,
    padding: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#555",
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    padding: 12,
  },
  clearAllBtn: {
    height: 46,
    borderRadius: 8,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  clearAllText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
