import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  ScrollView,
  Alert
} from 'react-native';
import Checkbox from 'expo-checkbox';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDoc, updateDoc, collection, addDoc } from 'firebase/firestore';

const HesapBakiyesiPage = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [value, setValue] = useState("");
  const [balance, setBalance] = useState(0);

  const navigation = useNavigation();
  const auth = getAuth();
  const db = getFirestore();

  // 🟢 Kart numarasını formatla
  const handleChange = (input) => {
    let numbersOnly = input.replace(/\D/g, "");
    numbersOnly = numbersOnly.slice(0, 16);
    let formatted = numbersOnly.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(formatted);
  };

  // 🟢 Kullanıcının mevcut bakiyesini Firestore'dan al
  useEffect(() => {
    const fetchBalance = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        setBalance(snap.data().balance || 0);
      }
    };
    fetchBalance();
  }, []);

  // 🟢 Ödeme yap ve Firestore’a kaydet
  const handlePayment = async () => {
    const amount = parseInt(value);
    if (!amount || amount <= 0) {
      Alert.alert("Hata", "Lütfen geçerli bir tutar girin.");
      return;
    }

    const user = auth.currentUser;
    if (!user) return;

    try {
      const userRef = doc(db, "users", user.uid);
      const newBalance = balance + amount;

      // Bakiye güncelle
      await updateDoc(userRef, { balance: newBalance });
      setBalance(newBalance);

      // Hesap hareketlerine ekle
      await addDoc(collection(db, "users", user.uid, "transactions"), {
        type: "Yükleme",
        amount,
        createdAt: new Date().toISOString(),
      });

      // Bildirim ekle
      await addDoc(collection(db, "users", user.uid, "notifications"), {
        message: `Hesabınıza ${amount} TL yüklendi.`,
        createdAt: new Date().toISOString(),
      });

      Alert.alert("Başarılı", `${amount} TL bakiyenize eklendi.`);
      setValue(""); // input sıfırlansın
    } catch (error) {
      console.log("Payment error:", error);
      Alert.alert("Hata", "Ödeme işlemi başarısız oldu.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* 🟢 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bakiye Yükle</Text>
      </View>

      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={{ alignItems:'center', paddingBottom:50 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.disContainer}>
            
            {/* 🟢 Bakiye Göster */}
            <View style={styles.bakiyeGosterContainer}>
              <View style={styles.mevcutBakiyeTextContainer}>
                <Text style={{fontWeight:'bold',fontSize:16}}>Mevcut Bakiye:</Text>
                <Text style={{fontWeight:'bold',fontSize:16}}>{balance} TL</Text>
              </View>
              <View style={styles.mevcutBakiyeTextContainer}>
                <Text style={{fontWeight:'bold',fontSize:16}}>Yüklenecek Tutar:</Text>
                <Text style={{fontWeight:'bold',fontSize:16}}>{value || 0} TL</Text>
              </View>
            </View>

            {/* 🟢 Bakiye Yükle */}
            <View style={styles.bakiyeYukleContainer}>
              <View style={styles.paraYukleButtonsContainer}>
                <TouchableOpacity onPress={()=>setValue('50')} style={styles.paraMiktarButtons}>
                  <Text style={styles.buttonText}>50 TL</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>setValue('100')} style={styles.paraMiktarButtons}>
                  <Text style={styles.buttonText}>100 TL</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>setValue('200')} style={styles.paraMiktarButtons}>
                  <Text style={styles.buttonText}>200 TL</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.tutarGirContainer}>
                <Text style={{fontWeight:'bold',fontSize:15}}>Özel Tutar:</Text>
                <TextInput 
                  style={styles.miktarGirInput}
                  value={value}
                  onChangeText={setValue}
                  keyboardType='numeric'
                  placeholder='100'
                />
                <Image style={styles.liraIcon} source={require('../../assets/images/turkish-lira.png')}/>
              </View>
            </View>

            {/* 🟢 Kart Bilgileri */}
            <View style={styles.kartBilgileriContainer}>
              <Text style={styles.kartBilgiText}>Kart Üzerindeki İsim</Text>
              <TextInput style={styles.kartInput} placeholder='Ad Soyad' />

              <Text style={styles.kartBilgiText}>Kart Numarası</Text>
              <TextInput
                style={styles.kartInput}
                placeholder='1234 5678 9012 3456'
                value={cardNumber}
                onChangeText={handleChange}
                keyboardType="number-pad"
              />

              <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                <Text style={{marginTop:5}}>Son Kullanma Tarihi</Text>
                <Text style={{marginTop:5}}>CCV Kodu</Text>
              </View>

              <View style={styles.sonKullanmaAndCvc}>
                <View style={styles.ayYılContainer}>
                  <TextInput style={styles.ayYılInputText} placeholder='Ay' keyboardType='numeric' maxLength={2}/>
                  <Text style={{fontWeight:'bold',fontSize:17,marginHorizontal:3}}>/</Text>
                  <TextInput style={styles.ayYılInputText} placeholder='Yıl' keyboardType='numeric' maxLength={2}/>
                </View>
                <TextInput
                  keyboardType='numeric'
                  style={{width:70,borderWidth:1,borderRadius:6,borderColor:'#C0C0C'}}
                  maxLength={3}
                  secureTextEntry={true} // 🟢 CCV şifre gibi
                />
              </View>
            </View>

            {/* 🟢 Kart Bilgilerimi Sakla */}
            <View style={styles.kartBilgilerimiSaklaContainer}>
              <TouchableOpacity style={styles.pressableContainer} onPress={()=>{setIsChecked(!isChecked)}}>
                <Text style={styles.garantiText}>
                  Garanti BBVA güvencesiyle{'\n'}kart bilgilerimi sakla.
                </Text>
                <Checkbox 
                  style={styles.checkboxStyle}
                  value={isChecked}
                  onValueChange={setIsChecked}
                  color={isChecked ? "green" : undefined}
                />
                <Image style={styles.garantiLogo} source={require('../../assets/garantilogo.png')} resizeMode='contain'/>
              </TouchableOpacity>
            </View>

            {/* 🟢 Ödeme Butonu */}
            <View style={styles.odemeyiGerceklestirButtonContainer}>
              <TouchableOpacity style={styles.odemeyiGerceklestirButton} onPress={handlePayment}>
                <Text style={styles.odemeyiGerceklestirButtonText}>Ödemeyi Gerçekleştir</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HesapBakiyesiPage;

const styles = StyleSheet.create({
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
  container:{ justifyContent:'flex-start', alignItems:'center', width:'100%' },
  disContainer:{ marginTop:15, width:'86%', alignSelf:'center', borderWidth:1, borderRadius:10, borderColor:'gray', alignItems:'center', paddingBottom:20 },
  bakiyeGosterContainer:{ width:'86%', paddingTop:20 },
  bakiyeYukleContainer:{ borderWidth:2, borderRadius:8, width:'86%', marginTop:25, borderColor:'lightgray', paddingTop:10, paddingHorizontal:10 },
  kartBilgileriContainer:{ width:'86%', paddingTop:10 },
  kartBilgilerimiSaklaContainer:{ width:'86%', paddingTop:20 },
  odemeyiGerceklestirButtonContainer:{ width:'86%', borderWidth:1, borderRadius:6, marginTop:20, marginBottom:70, height:50 },
  mevcutBakiyeTextContainer:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:7 },
  paraMiktarButtons:{ borderWidth:1, borderRadius:3, width:80, height:50, justifyContent:'center', alignItems:'center', backgroundColor:'#e2e2e0', borderColor:'lightgray' },
  paraYukleButtonsContainer:{ flexDirection:'row', justifyContent:'space-around', marginTop:20 },
  buttonText:{ fontWeight:'bold', fontSize:17 },
  tutarGirContainer:{ flexDirection:'row', justifyContent:'space-around', alignItems:'center', marginTop:20 },
  miktarGirInput:{ borderWidth:1, borderRadius:3, width:120, height:50, backgroundColor:'#e2e2e0', borderColor:'lightgray', paddingHorizontal:10 },
  liraIcon:{ position:'absolute', right:25 },
  kartInput:{ width:'100%', height:50, borderWidth:1, borderRadius:5, borderColor:'lightgray', marginTop:5, paddingHorizontal:10 },
  kartBilgiText:{ marginTop:10 },
  ayYılInputText:{ borderWidth:1, borderRadius:6, borderColor:'lightgray', width:50, textAlign:'center' },
  sonKullanmaAndCvc:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:10 },
  ayYılContainer:{ flexDirection:'row', alignItems:'center' },
  checkboxStyle:{ borderWidth:2, borderColor:'#007324', width:24, height:24 },
  garantiText:{ color:'#007324' },
  pressableContainer:{ flexDirection:'row', justifyContent:'space-around', borderWidth:2, borderRadius:10, borderColor:'green', alignItems:'center', paddingBottom:50, height:120, backgroundColor:'#e4eef5' },
  garantiLogo:{ position:'absolute', right:10, bottom:0, width:180 },
  odemeyiGerceklestirButton:{ width:'100%', height:'100%', borderWidth:1, backgroundColor:'black', justifyContent:'center', alignItems:'center' },
  odemeyiGerceklestirButtonText:{ color:'white', fontSize:15 },
});
