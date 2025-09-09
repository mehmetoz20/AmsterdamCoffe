import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomePage from "../screens/HomePage";
import AboneOlPageCoffe from "../screens/AboneOlPageCoffe";
import AboneOlPageSandwich from "../screens/AboneOlPageSandwich";
import HesapHareketleri from "../screens/HesapHareketleri";
import Bildirimler from "../screens/Bildirimler";
import AddressPage from "../screens/BottomSheetScreens/AddressPage";
import ChangePasswordPage from "../screens/BottomSheetScreens/ChangePasswordPage";
import InformationAndAssignmentPage from "../screens/BottomSheetScreens/InformationAndAssignmentPage";
import PayInfoPage from "../screens/BottomSheetScreens/PayInfoPage";
import UserInfoPage from "../screens/BottomSheetScreens/UserInfoPage";
import HesapBakiyesiPage from "../screens/HesapBakiyesiPage";
import QRScannerPage from "../screens/QRScannerPage";
import AdresDuzenlePage from'../screens/BottomSheetScreens/AdresDuzenlePage';
import AddCardPage from "../screens/BottomSheetScreens/AddCardPage.js";
const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomePage} />
      <Stack.Screen name="AboneOlCoffe" component={AboneOlPageCoffe} />
      <Stack.Screen name="AboneOlSandwich" component={AboneOlPageSandwich} />
      <Stack.Screen name="HesapHareketleri" component={HesapHareketleri} />
      <Stack.Screen name="Bildirimler" component={Bildirimler} />
      <Stack.Screen name="Address" component={AddressPage} />
      <Stack.Screen name="UserInfo" component={UserInfoPage} />
      <Stack.Screen name="PayInfo" component={PayInfoPage} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordPage} />
      <Stack.Screen name="InformationAndAssignment" component={InformationAndAssignmentPage} />
      <Stack.Screen name="HesapBakiyesi" component={HesapBakiyesiPage} />
      <Stack.Screen name="QRScanner" component={QRScannerPage} />
      <Stack.Screen name="AdresDuzenle" component={AdresDuzenlePage} />
      <Stack.Screen name="AddCard" component={AddCardPage} />

    </Stack.Navigator>
  );
};

export default HomeStack;
