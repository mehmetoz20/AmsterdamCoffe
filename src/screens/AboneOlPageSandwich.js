import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const AboneOlPageSandwich = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.logo}
        source={require('../../assets/images/sandwich.png')}
        imageStyle={{ opacity: 0.75 }}
        resizeMode='cover'
      >
        {/* 🟢 Header */}
        <View style={styles.headerBar}>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Ionicons name="arrow-back" size={26} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Abone Ol</Text>
        </View>

        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Amsterdam Mutfağında Taze</Text>
          <Text style={styles.headerText}>Üretilen Sandviçlerin Lezzeti</Text>
          <Text style={styles.headerText}>Abonelikle Buluştu. </Text>
        </View>

        <View style={styles.middleTextContainer}>
          <Text style={styles.middleText}>Her lokmasında tazelik ve özen taşıyan</Text>
          <Text style={styles.middleText}>sandviçlerimiz artık daha avantajlı</Text>
          <Text style={styles.middleText}>Mozeralla Sandviç ve Humus Grilled</Text>
          <Text style={styles.middleText}>Vegetable Sandviç seçenekleriyle, abonelik</Text>
          <Text style={styles.middleText}>sistemimiz tam sana göre</Text>
        </View>

        <Text style={styles.adetUrunText}>10 Sandviç Aboneliği</Text>

        <View style={styles.fiyatlarContainer}>
          <Text style={styles.eskiFiyatText}>
            2400 <FontAwesome6 name="turkish-lira-sign" size={14} color="white" />
          </Text>
          <Text style={styles.indirimliFiyatText}>
            1700 <FontAwesome6 name="turkish-lira-sign" size={25} color="white" />
          </Text>
        </View>
        <Text style={styles.kazancText}>
          Kazancınız 700.0 <FontAwesome6 name="turkish-lira-sign" size={20} color="white" />
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('HesapBakiyesi')}
          style={styles.bakiyeYukleButton}
        >
          <Text style={{ fontSize: 25, fontWeight: 'bold' }}>Bakiye Yükle</Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

export default AboneOlPageSandwich;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },
  headerBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 40,
  },
  headerTitle: {
    marginLeft: 10,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerText: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },
  middleText: {
    color: 'white',
    fontSize: 15,
  },
  adetUrunText: {
    color: 'white',
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
  eskiFiyatText: {
    color: 'white',
    fontSize: 17,
    textDecorationLine: 'line-through',
    marginRight: 15,
  },
  indirimliFiyatText: {
    fontSize: 35,
    color: 'white',
  },
  fiyatlarContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 45,
    width: '80%',
    marginTop: 10,
  },
  kazancText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  bakiyeYukleButton: {
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: 'white',
    width: '50%',
    height: '7%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  headerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  middleTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
