import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Modal from "react-native-modal";
import { Ionicons, MaterialIcons, Entypo, Feather, FontAwesome5 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";  // 🔑 logout import edildi

export const BottomSheetMenu = ({ isVisible, onClose }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();   // 🔑 Redux dispatch

  const MenuItem = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      {icon}
      <Text style={styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.bottomModal}
    >
      <View style={styles.sheet}>
        <View style={styles.handle} />

        <MenuItem
          icon={<Ionicons name="person-outline" size={22} color="black" />}
          label="Kullanıcı Bilgilerim"
          onPress={() => { navigation.navigate("UserInfo"); onClose(); }}
        />

        <MenuItem
          icon={<Ionicons name="card-outline" size={22} color="black" />}
          label="Ödeme Bilgilerim"
          onPress={() => { navigation.navigate("PayInfo"); onClose(); }}
        />

        <MenuItem
          icon={<Entypo name="location-pin" size={22} color="black" />}
          label="Adres Bilgileri"
          onPress={() => { navigation.navigate("Address"); onClose(); }}
        />

        <MenuItem
          icon={<Feather name="key" size={22} color="black" />}
          label="Şifreyi Değiştir"
          onPress={() => { navigation.navigate("ChangePassword"); onClose(); }}
        />

        <MenuItem
          icon={<FontAwesome5 name="file-contract" size={20} color="black" />}
          label="İletişim & Sözleşmeler"
          onPress={() => { navigation.navigate("InformationAndAssignment"); onClose(); }}
        />

        {/* 🔑 OTURUMU KAPAT */}
        <MenuItem
          icon={<MaterialIcons name="logout" size={22} color="black" />}
          label="Oturumu Kapat"
          onPress={() => {
            dispatch(logout());   // Redux logout
            onClose();            // Menü kapansın
          }}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  bottomModal: { justifyContent: "flex-end", margin: 0 },
  sheet: {
    backgroundColor: "white",
    paddingVertical: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#ccc",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 10,
    color: "black",
  },
});
