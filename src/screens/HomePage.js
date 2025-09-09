import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Dimensions, TouchableOpacity } from 'react-native';
import Slider from '../components/Slider';
import Cards from '../components/Cards';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Bakiye from '../components/Bakiye';
import { useNavigation } from '@react-navigation/native';
import { BottomSheetMenu } from '../components/BottomSheetMenu';
import { useSelector } from "react-redux";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { auth } from "../../firebaseConfig"; // 🔑 auth import
import app from "../../firebaseConfig";

const { width } = Dimensions.get("window");

const HomePage = () => {
  const navigation = useNavigation();
  const [menuVisible, setMenuVisible] = useState(false);
  const [firstName, setFirstName] = useState("");

  const { uid } = useSelector((state) => state.user); // Redux'tan UID al

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (uid) {
          // Firestore'dan kullanıcı çek
          const db = getFirestore(app);
          const userDoc = await getDoc(doc(db, "users", uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setFirstName(data.firstName || auth.currentUser?.displayName || "Kullanıcı");
            return;
          }
        }

        // Eğer Firestore'da yoksa → Google'dan al
        if (auth.currentUser) {
          setFirstName(auth.currentUser.displayName || "Kullanıcı");
        }
      } catch (error) {
        console.log("Firestore'dan kullanıcı alınamadı:", error);
        if (auth.currentUser) {
          setFirstName(auth.currentUser.displayName || "Kullanıcı");
        }
      }
    };

    fetchUserData();
  }, [uid]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Bildirimler')}>
          <EvilIcons name="bell" size={32} color="black" />
        </TouchableOpacity>

        <Image
          source={require('../../assets/images/amsterdam.png')}
          style={styles.iconLogo}
          resizeMode='contain'
        />

        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <FontAwesome name="user-o" size={24} color="black" />
        </TouchableOpacity>

        <BottomSheetMenu
          isVisible={menuVisible}
          onClose={() => setMenuVisible(false)}
        />
      </View>

      <View style={styles.hosgeldinAndBakiyeContainer}>
        <View>
          <Text style={{ fontSize: 17 }}>Hoşgeldin,</Text>
          <Text style={{ fontSize: 25, fontWeight: 'bold' }}>
            {firstName || "Misafir"}
          </Text>
        </View>
        <Bakiye />
      </View>

      <Slider />
      <Cards src="coffee" text1="Sıcak/Soğuk Filtre Kahve" text2={"& Americano Aboneliği"} text3={"Aylık 10 filtre Kahve hesabında"} fiyat1={600} fiyat2={1200} navigationAdress={'AboneOlCoffe'} />
      <Cards src="sandwich" text1="Sandwich Aboneliği" text2={"Aylık 10 sandwich Aboneliği"} text3={"Hesabında"} fiyat1={1700} fiyat2={2400} navigationAdress={'AboneOlSandwich'} />

      <View style={styles.sonHareketlerimContainer}>
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Son Hareketlerim</Text>
        <Pressable
          onPress={() => {
            navigation.navigate("History"); // 👈 TabBar’daki HesapHareketleri
          }}
        >
          <Text style={{ textDecorationLine: 'underline', fontSize: 15 }}>
            Tümünü Göster
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  header: {
    height: 70,
    width: width,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 50,
  },
  iconLogo: {
    height: 70,
    width: 180,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  hosgeldinAndBakiyeContainer: {
    width: width * 0.8,
    flexDirection: 'row',
    height: 70,
    justifyContent: 'space-between',
    marginTop: 10,
  },
  sonHareketlerimContainer: {
    width: width * 0.8,
    flexDirection: 'row',
    height: 70,
    justifyContent: 'space-between',
    marginTop: 10,
  },
});
