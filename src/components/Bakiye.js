import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, onSnapshot } from "firebase/firestore";

const Bakiye = () => {
  const navigation = useNavigation();
  const [balance, setBalance] = useState(0);

  const auth = getAuth();
  const db = getFirestore();

  // 🟢 Firestore’dan real-time bakiye oku
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const userRef = doc(db, "users", user.uid);

    // onSnapshot ile sürekli dinle
    const unsubscribe = onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        setBalance(snap.data().balance || 0);
      }
    });

    return () => unsubscribe(); // cleanup
  }, []);

  return (
    <TouchableOpacity onPress={() => navigation.navigate('HesapBakiyesi')}>
      <View style={styles.container}>
        <Image source={require('../../assets/images/turkish-lira.png')} />
        <Text style={styles.balanceText}>{balance}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default Bakiye;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: 120,
    borderWidth: 1,
    borderRadius: 10,
    height: 60,
    paddingHorizontal: 8,
  },
  balanceText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
