import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Checkbox from 'expo-checkbox';
import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BirthDatePicker from '../components/BirthDatePicker';
import { useDispatch } from 'react-redux';
import { register } from '../redux/userSlice';

const SignUpPage = () => {
  const [isChecked, setChecked] = useState(false);
  const [isChecked2, setChecked2] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState(""); 
  const [selectedGender, setSelectedGender] = useState(null); 

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const handleRegister = async () => {
  console.log("Button clicked"); 

  if (!isChecked) {
    Alert.alert("Uyarı", "Üyelik sözleşmesini kabul etmelisiniz.");
    return;
  }

  try {
    const result = await dispatch(register({ 
      email: email.trim().toLowerCase(), 
      password, 
      firstName, 
      lastName, 
      phone, 
      dob, 
      gender: selectedGender 
    }));

    console.log("Register result:", result);

    if (register.fulfilled.match(result)) {
      console.log("REGISTER FULFILLED:", result.payload);
      Alert.alert("Başarılı", "Kayıt işlemi başarılı!");
    } else {
      console.log("REGISTER REJECTED:", result.payload);
      Alert.alert("Hata", result.payload || "Kayıt başarısız oldu");
    }
  } catch (err) {
    console.log("Register CATCH error:", err);
    Alert.alert("Hata", err.message);
  }
};


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={styles.container}>

        {/* Geri Butonu */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={28} color="black" />
        </TouchableOpacity>

        {/* Logo */}
        <Image
          source={require('../../assets/images/amsterdam.png')} 
          style={styles.logo} 
          resizeMode="contain"
        />

        {/* Form Alanları */}
        <View style={styles.inputContainer}>
          <TextInput placeholder="Adınız" value={firstName} onChangeText={setFirstName} style={styles.input} />
          <FontAwesome5 name="user-alt" size={20} color="black" />
        </View>

        <View style={styles.inputContainer}>
          <TextInput placeholder="Soyadınız" value={lastName} onChangeText={setLastName} style={styles.input} />
          <FontAwesome5 name="user-friends" size={20} color="black" />
        </View>

        <View style={styles.inputContainer}>
          <TextInput placeholder="E-posta adresiniz" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
          <MaterialIcons name="email" size={20} color="black" />
        </View>

        <View style={styles.inputContainer}>
          <TextInput placeholder="Parola" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
          <MaterialIcons name="lock" size={20} color="black" />
        </View>

        <View style={styles.inputContainer}>
          <TextInput placeholder="Telefon numaranız" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />
          <MaterialIcons name="phone" size={20} color="black" />
        </View>

        {/* Doğum Tarihi */}
        <BirthDatePicker value={dob} onChange={setDob} />

        {/* Cinsiyet Seçimi */}
        <View style={styles.cinsiyetContainer}>
          <TouchableOpacity
            style={[styles.cinsiyetButton, selectedGender === "Kadın" && { backgroundColor: "black" }]}
            onPress={() => setSelectedGender("Kadın")}
          >
            <Text style={[styles.buttonText, selectedGender === "Kadın" && { color: "white" }]}>Kadın</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cinsiyetButton, selectedGender === "Erkek" && { backgroundColor: "black" }]}
            onPress={() => setSelectedGender("Erkek")}
          >
            <Text style={[styles.buttonText, selectedGender === "Erkek" && { color: "white" }]}>Erkek</Text>
          </TouchableOpacity>
        </View>

        {/* Checkboxlar */}
        <View style={styles.row}>
          <Checkbox value={isChecked} onValueChange={setChecked} color={isChecked ? '#000' : undefined} />
          <Text style={styles.label}>Üyelik Sözleşmesini okudum ve kabul ediyorum.</Text>
        </View>

        <View style={styles.row}>
          <Checkbox value={isChecked2} onValueChange={setChecked2} color={isChecked2 ? '#000' : undefined} />
          <Text style={styles.label}>Kampanyalardan haberdar olmak istiyorum.</Text>
        </View>

        {/* Kayıt Ol Butonu */}
        <TouchableOpacity style={styles.uyeOlButton} onPress={handleRegister}>
          <Text style={styles.uyeOlButtonText}>Hemen Üye Ol</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

export default SignUpPage;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: 'white' },
  backButton: { alignSelf: 'flex-start', marginLeft: 20, marginBottom: 10 },
  logo: { width: '80%', height: 50, marginBottom: 20 },
  inputContainer: {
    width: '80%',
    height: 50,
    borderWidth: 0.5,
    borderRadius: 5,
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  input: { flex: 1, fontSize: 16 },
  cinsiyetContainer: { width: '80%', flexDirection: 'row', justifyContent: 'space-between', marginTop: 25, marginBottom: 10 },
  cinsiyetButton: { width: '47%', borderWidth: 1, borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center' },
  buttonText: { textAlign: 'center', fontSize: 20, color: 'black' },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 8, width: '90%' },
  label: { marginLeft: 10, fontSize: 15, color: '#000', flexShrink: 1 },
  uyeOlButton: { width: '80%', alignItems: 'center', justifyContent: 'center', borderWidth: 2, height: 45, borderRadius: 10, marginTop: 20 },
  uyeOlButtonText: { fontSize: 18, fontWeight: 'bold' },
});
