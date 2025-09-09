import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import app from "../../../firebaseConfig";

const AdresDuzenlePage = () => {
  const [baslik, setBaslik] = useState("");
  const [telefon, setTelefon] = useState("");
  const [sehir, setSehir] = useState("");
  const [ilce, setIlce] = useState("");
  const [mahalle, setMahalle] = useState("");
  const [adres, setAdres] = useState("");
  const [adresTarifi, setAdresTarifi] = useState("");

  const auth = getAuth();
  const db = getFirestore(app);
  const navigation = useNavigation();

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      // 🛑 Zorunlu alan kontrolü
      if (!baslik || !telefon || !sehir || !ilce || !mahalle) {
        Alert.alert("Eksik Bilgi", "Lütfen tüm zorunlu alanları doldurunuz.");
        return;
      }

      await addDoc(collection(db, "users", user.uid, "addresses"), {
        baslik,
        telefon,
        sehir,
        ilce,
        mahalle,
        adres,        // opsiyonel
        adresTarifi,  // opsiyonel
        createdAt: new Date().toISOString(),
      });

      navigation.goBack(); // Kaydedince geri dön
    } catch (error) {
      console.log("Adres kaydedilemedi:", error);
      Alert.alert("Hata", "Adres kaydedilirken bir hata oluştu.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Adres Düzenle</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text>* Adres Başlığı</Text>
        <TextInput
          style={styles.input}
          value={baslik}
          onChangeText={setBaslik}
          placeholder="Ev / İş"
        />

        <Text>* Cep Telefonu</Text>
        <TextInput
          style={styles.input}
          value={telefon}
          onChangeText={setTelefon}
          placeholder="(5XX) XXX XX XX"
          keyboardType="phone-pad"
        />

        <Text>* Şehir</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={sehir}
            onValueChange={(val) => setSehir(val)}
          >
            <Picker.Item label="Şehir Seçiniz" value="" />
            <Picker.Item label="Denizli" value="Denizli" />
          </Picker>
        </View>

        <Text>* İlçe</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={ilce}
            onValueChange={(val) => setIlce(val)}
          >
            <Picker.Item label="İlçe Seçiniz" value="" />
            <Picker.Item label="Pamukkale" value="Pamukkale" />
          </Picker>
        </View>

        <Text>* Mahalle</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={mahalle}
            onValueChange={(val) => setMahalle(val)}
          >
            <Picker.Item label="Mahalle Seçiniz" value="" />
            <Picker.Item label="Siteler Mahallesi" value="Siteler Mahallesi" />
            <Picker.Item label="Mehmetçik Mahallesi" value="Mehmetçik Mahallesi" />
            <Picker.Item label="Kuşpınar Mahallesi" value="Kuşpınar Mahallesi" />
            <Picker.Item label="Kınıklı Mahallesi" value="Kınıklı Mahallesi" />
            <Picker.Item label="Yunus Emre Mahallesi" value="Yunus Emre Mahallesi" />
            <Picker.Item label="Bağbaşı Mahallesi" value="Bağbaşı Mahallesi" />
            <Picker.Item label="İstiklal Mahallesi" value="İstiklal Mahallesi" />
            <Picker.Item label="Deliktaş Mahallesi" value="Deliktaş Mahallesi" />
            <Picker.Item label="Fesleğen Mahallesi" value="Fesleğen Mahallesi" />
          </Picker>
        </View>

        <Text>Adres (Opsiyonel)</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={adres}
          onChangeText={setAdres}
          placeholder="Açık adresinizi yazınız"
          multiline
        />

        <Text>Adres Tarifi (Opsiyonel)</Text>
        <TextInput
          style={[styles.input, { height: 60 }]}
          value={adresTarifi}
          onChangeText={setAdresTarifi}
          placeholder="Örn: Parkın karşısı, beyaz bina"
          multiline
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Adresi Kaydet</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdresDuzenlePage;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  headerText: { fontSize: 20, marginLeft: 10, fontWeight: "bold" },
  scrollContent: { padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "lightgray",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
    height: 45,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "lightgray",
    borderRadius: 5,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  saveButton: {
    backgroundColor: "black",
    borderRadius: 5,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  saveButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
