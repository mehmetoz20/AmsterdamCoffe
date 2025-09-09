import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  collection,
  query,
  onSnapshot,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import app from "../../../firebaseConfig";

const AddressPage = () => {
  const [addresses, setAddresses] = useState([]);
  const navigation = useNavigation();
  const auth = getAuth();
  const db = getFirestore(app);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(collection(db, "users", user.uid, "addresses"));
    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setAddresses(list);
    });

    return () => unsubscribe();
  }, []);

  // Tek adres silme
  const deleteAddress = async (id) => {
    try {
      const user = auth.currentUser;
      if (!user) return;
      await deleteDoc(doc(db, "users", user.uid, "addresses", id));
    } catch (error) {
      console.log("Adres silinemedi:", error);
    }
  };

  // Tüm adresleri silme
  const deleteAllAddresses = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "addresses")
      );
      snapshot.forEach(async (docu) => {
        await deleteDoc(doc(db, "users", user.uid, "addresses", docu.id));
      });
    } catch (error) {
      console.log("Tüm adresler silinemedi:", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Adres Bilgilerim</Text>
      </View>

      {/* Eğer adres yoksa */}
      {addresses.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Kayıtlı adresiniz bulunmamaktadır.
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={addresses}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <FontAwesome
                    name="home"
                    size={20}
                    color="green"
                    style={{ marginRight: 10 }}
                  />
                  <View>
                    <Text style={styles.title}>{item.baslik}</Text>
                    <Text style={styles.subText}>{item.adres}</Text>
                  </View>
                </View>

                <TouchableOpacity onPress={() => deleteAddress(item.id)}>
                  <AntDesign name="closecircle" size={22} color="red" />
                </TouchableOpacity>
              </View>
            )}
          />

          {/* Hepsini Sil */}
          <TouchableOpacity
            style={styles.deleteAllButton}
            onPress={() =>
              Alert.alert(
                "Onay",
                "Tüm adresleri silmek istediğinize emin misiniz?",
                [
                  { text: "İptal", style: "cancel" },
                  { text: "Evet", onPress: deleteAllAddresses },
                ]
              )
            }
          >
            <Text style={styles.deleteAllText}>Hepsini Sil</Text>
          </TouchableOpacity>
        </>
      )}

      {/* Yeni adres ekleme */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AdresDuzenle")}
      >
        <Text style={styles.addButtonText}>Yeni Adres Ekle</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default AddressPage;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerText: { fontSize: 20, marginLeft: 10, fontWeight: "bold" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 16, color: "#555" },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  title: { fontSize: 16, fontWeight: "bold" },
  subText: { fontSize: 14, color: "#555" },
  addButton: {
    borderWidth: 1,
    borderColor: "gray",
    margin: 20,
    borderRadius: 5,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: { fontSize: 16, fontWeight: "bold" },
  deleteAllButton: {
    backgroundColor: "red",
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 5,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteAllText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
