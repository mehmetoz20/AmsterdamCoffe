import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const AboneOlPageCoffe = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.logo}
        source={require('../../assets/images/CoffeeDikey.png')}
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
          <Text style={styles.headerText}>Amsterdam Tarafından Özenle</Text>
          <Text style={styles.headerText}>Kavrulan Çekirdeklerin Büyüsü</Text>
          <Text style={styles.headerText}>Abonelik ile birleşti. </Text>
        </View>

        <View style={styles.middleTextContainer}>
          <Text style={styles.middleText}>Her gün farklı yöreden demlenen zengin</Text>
          <Text style={styles.middleText}>aromalı kahvemizden vazgeçmeyenleri</Text>
          <Text style={styles.middleText}>abonelik ile tanıştıralım.</Text>
        </View>

        <Text style={styles.adetUrunText}>10 Filtre Kahve</Text>

        <View style={styles.fiyatlarContainer}>
          <Text style={styles.eskiFiyatText}>
            1200 <FontAwesome6 name="turkish-lira-sign" size={14} color="white" />
          </Text>
          <Text style={styles.indirimliFiyatText}>
            600 <FontAwesome6 name="turkish-lira-sign" size={25} color="white" />
          </Text>
        </View>

        <Text style={styles.kazancText}>
          Kazancınız 600.0 <FontAwesome6 name="turkish-lira-sign" size={20} color="white" />
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('HesapBakiyesi')}
          style={styles.bakiyeYukleButton}
        >
          <Text style={{ fontSize: 25, fontWeight: 'bold' }}>Bakiye Yükle</Text>
        </TouchableOpacity>

        <View style={styles.finalTextContainer}>
          <Text style={styles.finalText}>
            *Aboneliğindeki kahve hakkın bittiğinde, tekrar
          </Text>
          <Text style={styles.finalText}>yenileyebilirsin.</Text>
          <Text style={styles.finalText}>
            *Amsterdam Coffee Shop gerekli gördüğü durumlarda,
          </Text>
          <Text style={styles.finalText}>
            değişiklik yapma hakkını saklı tutar.
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
};

export default AboneOlPageCoffe;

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
  finalText: {
    color: 'white',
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
  finalTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
