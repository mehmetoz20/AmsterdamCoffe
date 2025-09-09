import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import app from "../../../firebaseConfig";
import {
  getAuth,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";

const ChangePasswordPage = () => {
  const navigation = useNavigation();
  const auth = getAuth(app);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordAgain, setNewPasswordAgain] = useState("");

  const handleUpdate = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        Alert.alert("Hata", "Oturum bulunamadı. Lütfen tekrar giriş yapın.");
        return;
      }

      if (!currentPassword || !newPassword || !newPasswordAgain) {
        Alert.alert("Uyarı", "Lütfen tüm alanları doldurun.");
        return;
      }

      if (newPassword !== newPasswordAgain) {
        Alert.alert("Uyarı", "Yeni parola ve tekrarı uyuşmuyor.");
        return;
      }

      if (newPassword.length < 6) {
        Alert.alert("Uyarı", "Yeni parolanız en az 6 karakter olmalı.");
        return;
      }

      const credential = EmailAuthProvider.credential(user.email, currentPassword);

      try {
        await reauthenticateWithCredential(user, credential);
      } catch (e) {
        Alert.alert("Hata", "Güncel parolanız yanlış.");
        return;
      }

      await updatePassword(user, newPassword);

      Alert.alert("Başarılı", "Parolanız güncellendi ✅", [
        { text: "Tamam", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert("Hata", err?.message ?? "Beklenmeyen bir hata oluştu.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Şifre Değiştir</Text>
      </View>

      {/* Form */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Güncel Parolanız</Text>
        <TextInput
          style={styles.inputStyle}
          secureTextEntry
          autoCapitalize="none"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          placeholder="Mevcut parolanız"
          placeholderTextColor="#888"
        />

        <Text style={styles.label}>Yeni Parolanız</Text>
        <TextInput
          style={styles.inputStyle}
          secureTextEntry
          autoCapitalize="none"
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="En az 6 karakter"
          placeholderTextColor="#888"
        />

        <Text style={styles.label}>Yeni Parolanız (Tekrar)</Text>
        <TextInput
          style={styles.inputStyle}
          secureTextEntry
          autoCapitalize="none"
          value={newPasswordAgain}
          onChangeText={setNewPasswordAgain}
          placeholder="Yeni parola tekrar"
          placeholderTextColor="#888"
        />
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.parolamiGuncelleButton} onPress={handleUpdate}>
        <Text style={styles.parolamiGuncelleText}>Parolamı Güncelle</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ChangePasswordPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5", // gri arkaplan
  },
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
  inputContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
  },
  label: {
    marginTop: 12,
    marginBottom: 4,
    fontSize: 14,
    color: "black",
    fontWeight: "500",
  },
  inputStyle: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    height: 45,
    borderRadius: 6,
    backgroundColor: "white",
    paddingHorizontal: 10,
    fontSize: 15,
  },
  parolamiGuncelleButton: {
    width: "90%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    backgroundColor: "white",
    borderRadius: 6,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  parolamiGuncelleText: {
    fontWeight: "bold",
    fontSize: 15,
    color: "black",
  },
});
