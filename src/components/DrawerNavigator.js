import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AddressPage from '../screens/DrawerScreens/AddressPage';
import ChangePasswordPage from '../screens/DrawerScreens/ChangePasswordPage';
import InformationAndAssignmentPage from '../screens/DrawerScreens/InformationAndAssignmentPage';
import UserInfoPage from '../screens/DrawerScreens/UserInfoPage';
import PayInfoPage from '../screens/DrawerScreens/PayInfoPage';
import LogoutPage from '../screens/DrawerScreens/LogoutPage';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer=createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator screenOptions={{drawerPosition:'right'}}>
        
         <Drawer.Screen name="UserInformation" component={UserInfoPage} options={{title:'Kullanıcı Bilgilerim'}}/>
       <Drawer.Screen name="PayInformation" component={PayInfoPage} options={{title:'Ödeme Bilgilerim'}}/>
        <Drawer.Screen name="Addres" component={AddressPage} options={{title:'Adres Bilgileri'}}/>
       <Drawer.Screen name="Password" component={ChangePasswordPage} options={{title:'Şifreyi Değiştir'}}/>            <Drawer.Screen name="Information" component={InformationAndAssignmentPage} options={{title:'İletişim & Sözleşmeler'}}/>
        <Drawer.Screen name="Logout" component={LogoutPage}options={{title:'Oturumu kapat'}} />
        
    
    </Drawer.Navigator>
  )
}

export default DrawerNavigator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
