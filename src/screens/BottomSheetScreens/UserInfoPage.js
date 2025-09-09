import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { RadioButton } from "react-native-paper";
import { getAuth, deleteUser } from "firebase/auth";
import { getFirestore, doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import app from "../../../firebaseConfig";
import { useDispatch, useSelector } from "react-redux";
import { updateUser, logout } from "../../redux/userSlice";
import { useNavigation } from "@react-navigation/native";

const UserInfoPage = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { uid, email } = useSelector((state) => state.user);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(new Date());
  const [gender, setGender] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  const auth = getAuth(app);
  const db = getFirestore(app);

  // Firestore'dan kullanıcı bilgilerini çek
  useEffect(() => {
    const fetchUser = async () => {
      if (!uid) return;
      try {
        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setFirstName(data.firstName || "");
          setLastName(data.lastName || "");
          setPhone(data.phone || "");
          setGender(data.gender || null);

          if (data.dob) {
            if (data.dob.toDate) {
              // Firestore Timestamp
              setDate(data.dob.toDate());
            } else {
              // String olarak kaydedilmişse
              const parsedDate = new Date(data.dob);
              if (!isNaN(parsedDate.getTime())) {
                setDate(parsedDate);
              }
            }
          }
        }
      } catch (err) {
        console.log("Kullanıcı bilgileri alınamadı:", err);
      }
    };

    fetchUser();
  }, [uid]);

  // Doğum tarihi seçme
  const onChange = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  // Kaydet butonu
  const handleSave = async () => {
    try {
      if (!uid) return;
      await updateDoc(doc(db, "users", uid), {
        firstName,
        lastName,
        phone,
        dob: date instanceof Date ? date.toISOString() : null,
        gender,
      });

      dispatch(
        updateUser({
          firstName,
          lastName,
          phone,
          dob: date instanceof Date ? date.toISOString() : null,
          gender,
        })
      );

      Alert.alert("Başarılı", "Bilgileriniz güncellendi ✅");
    } catch (err) {
      Alert.alert("Hata", err.message);
    }
  };

  // Hesap silme alert
  const confirmDeleteAccount = () => {
    Alert.alert(
      "Hesap Silme",
      "Sistemimizdeki hesabınız ve tüm veriler kalıcı olarak silinecektir. Bu işlemin geri dönüşü yoktur. Emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        {
          text: "Sil",
          style: "destructive",
          onPress: handleDeleteAccount,
        },
      ]
    );
  };

  // Hesabı sil
  const handleDeleteAccount = async () => {
    try {
      if (!auth.currentUser) return;

      if (uid) {
        await deleteDoc(doc(db, "users", uid));
      }

      await deleteUser(auth.currentUser);

      dispatch(logout()); // RootNavigation otomatik AuthStack'e yönlendirir
    } catch (err) {
      Alert.alert("Hata", err.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Bilgilerim</Text>
      </View>

      {/* Inputlar */}
      <View style={styles.inputContainers}>
        <Text style={styles.textTitles}>Adınız*</Text>
        <TextInput
          style={styles.isimInput}
          value={firstName}
          onChangeText={setFirstName}
        />

        <Text style={styles.textTitles}>Soyadınız*</Text>
        <TextInput
          style={styles.isimInput}
          value={lastName}
          onChangeText={setLastName}
        />

        <Text style={styles.textTitles}>E-posta*</Text>
        <TextInput style={styles.isimInput} value={email} editable={false} />

        <Text style={styles.textTitles}>Cep Telefonu Numaranız</Text>
        <TextInput
          style={styles.isimInput}
          value={phone}
          onChangeText={setPhone}
          placeholder="(5xx) xxx xx xx"
        />
      </View>

      {/* Doğum Tarihi */}
      <View style={styles.dateTimeContainer}>
        <Text>Doğum Tarihiniz:</Text>
        <Text style={{ textAlign: "center" }}>
          {date instanceof Date && !isNaN(date.getTime())
            ? date.toLocaleDateString()
            : "Seçilmedi"}
        </Text>
        <TouchableOpacity
          onPress={() => setShowPicker(true)}
          style={styles.dateButton}
        >
          <FontAwesome5 name="calendar-alt" size={24} color="black" />
        </TouchableOpacity>
        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="calendar"
            onChange={onChange}
          />
        )}
      </View>

      {/* Cinsiyet */}
      <View style={styles.radioButtonContainer}>
        <Text style={{ fontWeight: "bold" }}>Cinsiyet Seç:</Text>
        <View style={{ flexDirection: "row" }}>
          <RadioButton
            value="Kadın"
            status={gender === "Kadın" ? "checked" : "unchecked"}
            onPress={() => setGender("Kadın")}
          />
          <Text style={styles.cinsiyetTextKadın}>Kadın</Text>

          <RadioButton
            value="Erkek"
            status={gender === "Erkek" ? "checked" : "unchecked"}
            onPress={() => setGender("Erkek")}
          />
          <Text style={styles.cinsiyetTextErkek}>Erkek</Text>
        </View>
      </View>

      {/* Kaydet */}
      <TouchableOpacity
        style={styles.degisiklikleriKaydetButton}
        onPress={handleSave}
      >
        <Text style={styles.degisiklikleriKaydetText}>
          Değişiklikleri Kaydet
        </Text>
      </TouchableOpacity>

      <View style={styles.separator} />

      {/* Hesap Sil */}
      <TouchableOpacity
        style={styles.hesapSilmeButton}
        onPress={confirmDeleteAccount}
      >
        <Ionicons name="trash" size={24} color="black" />
        <Text style={{ fontSize: 15 }}>
          Hesabımı kalıcı olarak silmek istiyorum.
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default UserInfoPage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerText: { fontSize: 20, marginLeft: 10, fontWeight: "bold" },
  inputContainers: { width: "90%", alignSelf: "center", marginTop: 20 },
  isimInput: {
    borderRadius: 5,
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
  },
  textTitles: { marginTop: 5, fontWeight: "bold" },
  dateTimeContainer: {
    flexDirection: "row",
    width: "90%",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
    alignSelf: "center",
  },
  dateButton: {
    borderWidth: 1,
    borderRadius: 4,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  radioButtonContainer: {
    width: "90%",
    marginTop: 15,
    alignSelf: "center",
  },
  cinsiyetTextKadın: { marginTop: 8, marginRight: 15 },
  cinsiyetTextErkek: { marginTop: 8 },
  degisiklikleriKaydetButton: {
    width: "90%",
    height: 45,
    borderRadius: 4,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 20,
  },
  degisiklikleriKaydetText: { color: "white", fontSize: 16 },
  hesapSilmeButton: {
    width: "90%",
    height: 50,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderWidth: 1,
    marginTop: 30,
    alignSelf: "center",
  },
  separator: {
    borderBottomColor: "#929191",
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginVertical: 10,
    width: "80%",
    alignSelf: "center",
  },
});
