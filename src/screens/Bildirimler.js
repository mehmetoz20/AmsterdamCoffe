import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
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
import { useNavigation } from "@react-navigation/native";

const Bildirimler = () => {
  const [notifications, setNotifications] = useState([]);
  const auth = getAuth();
  const db = getFirestore();
  const navigation = useNavigation();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "users", user.uid, "notifications"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setNotifications(list);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    const user = auth.currentUser;
    if (!user) return;

    Alert.alert("Bildirim Sil", "Bu bildirimi silmek istediğine emin misin?", [
      { text: "Vazgeç", style: "cancel" },
      {
        text: "Sil",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, "users", user.uid, "notifications", id));
          } catch (e) {
            Alert.alert("Hata", "Bildirim silinirken sorun oluştu.");
          }
        },
      },
    ]);
  };

  const handleDeleteAll = async () => {
    const user = auth.currentUser;
    if (!user || notifications.length === 0) return;

    Alert.alert(
      "Tüm Bildirimleri Sil",
      "Tüm bildirimler kalıcı olarak silinecek. Emin misin?",
      [
        { text: "Vazgeç", style: "cancel" },
        {
          text: "Hepsini Sil",
          style: "destructive",
          onPress: async () => {
            try {
              // koleksiyondaki tüm dökümanları çekip sil
              const snap = await getDocs(
                collection(db, "users", user.uid, "notifications")
              );
              const tasks = snap.docs.map((d) =>
                deleteDoc(doc(db, "users", user.uid, "notifications", d.id))
              );
              await Promise.all(tasks);
            } catch (e) {
              Alert.alert("Hata", "Bildirimler silinirken sorun oluştu.");
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.date}>
          {new Date(item.createdAt).toLocaleString()}
        </Text>
      </View>

      {/* Kırmızı X ikonu */}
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Bildirimler</Text>
      </View>

      {/* Hiç bildirim yoksa boş durum */}
      {notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require("../../assets/images/empty_notifications.png")}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <Text style={styles.emptyText}>Şu anlık hiç bildirimin yok</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={notifications}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 90 }}
          />

          {/* Hepsini Sil butonu */}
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
    </SafeAreaView>
  );
};

export default Bildirimler;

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
  headerText: { fontSize: 20, marginLeft: 10, fontWeight: "normal" },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyImage: {
    width: "50%",
    height: "50%",
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 18,
    color: "#000",
    fontWeight: "bold",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  message: { fontSize: 16, fontWeight: "bold" },
  date: { fontSize: 14, color: "#555", marginTop: 4 },
  deleteIconBtn: {
    marginLeft: 12,
    padding: 2,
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
