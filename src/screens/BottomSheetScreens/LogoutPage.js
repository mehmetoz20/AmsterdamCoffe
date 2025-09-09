import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";

const LogoutPage = () => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={() => dispatch(logout())}  // 🔑 Çıkış yap → RootNavigation LoginPage'e döner
      >
        <Text style={styles.textButton}>Oturumu Kapat</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LogoutPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  logoutButton: {
    width: "80%",
    height: 45,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "black",
    justifyContent: "center",
    marginBottom: 20,
  },
  textButton: {
    textAlign: "center",
    color: "white",
    fontSize: 18,
    fontWeight: "500",
  },
});
