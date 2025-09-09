import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { addCard } from "../../redux/cardsSlice";
import { db } from "../../../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

const AddCardPage = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvc, setCvc] = useState("");
  const [amount, setAmount] = useState("");

  const handleAmountSelect = (value) => setAmount(String(value));

  // Kart numarasını otomatik formatla
  const formatCardNumber = (text) => {
    // sadece rakamları al
    let cleaned = text.replace(/\D+/g, "");
    // max 16 rakam
    cleaned = cleaned.substring(0, 16);
    // her 4 rakamdan sonra boşluk ekle
    let formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
    setNumber(formatted);
  };

  const handleSave = async () => {
    const monthNum = parseInt(expiryMonth, 10);
    const yearNum = parseInt(expiryYear, 10);

    if (!name || !number || !expiryMonth || !expiryYear || !cvc || !amount) {
      alert("Lütfen tüm bilgileri doldurun ve tutar seçin.");
      return;
    }
    if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
      alert("Ay 01 ile 12 arasında olmalıdır.");
      return;
    }
    if (isNaN(yearNum) || yearNum < 2026) {
      alert("Yıl en az 2026 olmalıdır.");
      return;
    }
    if (!/^\d{3}$/.test(cvc)) {
      alert("CVC 3 basamaklı olmalıdır.");
      return;
    }

    const cardData = {
      name,
      number,
      expiry: `${expiryMonth}/${expiryYear}`,
      cvc,
      amount,
    };

    try {
      const docRef = await addDoc(collection(db, "cards"), cardData);
      dispatch(addCard({ id: docRef.id, ...cardData }));

      alert("Kart başarıyla kaydedildi.");
      navigation.goBack();
    } catch (error) {
      console.log("Kart ekleme hatası:", error);
      alert("Kart kaydedilirken hata oluştu.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kart Ekle</Text>
      </View>

      {/* Tutar Seçimi */}
      <View style={styles.amountContainer}>
        <Text style={styles.sectionTitle}>Yüklemek İstediğin Tutar</Text>
        <View style={styles.amountButtons}>
          {[50, 100, 200].map((val) => (
            <TouchableOpacity
              key={val}
              style={[
                styles.amountButton,
                amount === String(val) && styles.amountButtonSelected,
              ]}
              onPress={() => handleAmountSelect(val)}
            >
              <Text
                style={[
                  styles.amountButtonText,
                  amount === String(val) && styles.amountButtonTextSelected,
                ]}
              >
                {val} TL
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { flex: 1 }]}>Özel Tutar:</Text>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Tutar"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <Text style={{ fontSize: 18, marginLeft: 5 }}>₺</Text>
        </View>
      </View>

      {/* Kart Bilgileri */}
      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Kart Bilgileri</Text>

        <Text style={styles.label}>Kart Üzerindeki İsim</Text>
        <TextInput
          style={styles.input}
          placeholder="Ad Soyad"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Kart Numarası</Text>
        <TextInput
          style={styles.input}
          placeholder="1234 5678 9012 3456"
          keyboardType="numeric"
          value={number}
          maxLength={19} // 16 rakam + 3 boşluk
          onChangeText={formatCardNumber}
        />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 5 }}>
            <Text style={styles.label}>Ay</Text>
            <TextInput
              style={styles.input}
              placeholder="MM"
              keyboardType="numeric"
              maxLength={2}
              value={expiryMonth}
              onChangeText={setExpiryMonth}
            />
          </View>
          <View style={{ flex: 1, marginRight: 5 }}>
            <Text style={styles.label}>Yıl</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY"
              keyboardType="numeric"
              maxLength={4}
              value={expiryYear}
              onChangeText={setExpiryYear}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>CVC Kodu</Text>
            <TextInput
              style={styles.input}
              placeholder="***"
              keyboardType="numeric"
              maxLength={3}
              value={cvc}
              secureTextEntry={true} // 👈 Şifre gibi göster
              onChangeText={setCvc}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Kartımı Kaydet</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AddCardPage;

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
  headerTitle: { marginLeft: 10, fontSize: 18, fontWeight: "bold", color: "black" },
  amountContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
    backgroundColor: "white",
    borderRadius: 6,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  sectionTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 10 },
  amountButtons: { flexDirection: "row", justifyContent: "space-between", marginVertical: 15 },
  amountButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#f2f2f2",
    marginHorizontal: 5,
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
  },
  amountButtonSelected: { backgroundColor: "black", borderColor: "black" },
  amountButtonText: { fontWeight: "bold", color: "black" },
  amountButtonTextSelected: { color: "white" },
  form: { width: "90%", alignSelf: "center", marginTop: 20 },
  label: { fontWeight: "bold", marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    backgroundColor: "white",
    paddingHorizontal: 10,
    marginBottom: 15,
    height: 45,
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  saveButton: {
    backgroundColor: "black",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    marginTop: 10,
  },
  saveButtonText: { fontWeight: "bold", fontSize: 16, color: "white" },
});
