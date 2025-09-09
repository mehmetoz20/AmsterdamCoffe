// src/navigation/MainTabs.js
import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

// Tab içerikleri
import HomeStack from "./HomeStack";
import HesapBakiyesiPage from "../screens/HesapBakiyesiPage";
import HesapHareketleri from "../screens/HesapHareketleri";
import Bildirimler from "../screens/Bildirimler";
import Kampanyalar from "../screens/Kampanyalar";

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
      }}
    >
      {/* Home Stack */}
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      {/* Kampanyalar */}
      <Tab.Screen
        name="Gift"
        component={Kampanyalar}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="gift" size={24} color={color} />
          ),
          title: "Kampanyalar",
        }}
      />

      {/* QR Ortadaki Özel Buton */}
      <Tab.Screen
        name="QR"
        component={HomeStack}
        options={{
          tabBarButton: (props) => (
            <TouchableOpacity {...props} style={styles.qrButton}>
              <Ionicons name="qr-code" size={28} color="white" />
            </TouchableOpacity>
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate("HomeStack", { screen: "QRScanner" });
          },
        })}
      />

      {/* Wallet */}
      <Tab.Screen
        name="Wallet"
        component={HesapBakiyesiPage}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="wallet" size={24} color={color} />
          ),
          title: "Bakiyem",
        }}
      />

      {/* History */}
      <Tab.Screen
        name="History"
        component={HesapHareketleri}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="time" size={24} color={color} />
          ),
          title: "Son Hareketlerim",
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabs;

const styles = StyleSheet.create({
  qrButton: {
    top: -20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});
