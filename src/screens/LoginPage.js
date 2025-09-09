import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useSelector, useDispatch } from "react-redux";
import { setEmail, setPassword, login, setIsAuth } from "../redux/userSlice";

import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../../firebaseConfig";

const LoginPage = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { email, password } = useSelector((s) => s.user);

  // ✅ Google Sign-In config
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        "24426073095-upcmuopfce8c9kdved5d3c99tdc5bhfp.apps.googleusercontent.com", // Web Client ID
      offlineAccess: true,
    });
    console.log("✅ GoogleSignin configure edildi");
  }, []);

  // ✅ Normal Email/Şifre login
  const handleLogin = async () => {
    console.log("👉 Normal login denemesi:", email);
    const result = await dispatch(login({ email, password }));
    if (!login.fulfilled.match(result)) {
      Alert.alert("Hata", result.payload || "Giriş başarısız oldu");
    } else {
      console.log("✅ Normal login başarılı!");
      dispatch(setIsAuth(true)); // RootNavigation MainTabs'e geçecek
    }
  };

  // ✅ Google Login (her zaman hesap seçtirme)
  const handleGoogleLogin = async () => {
    try {
      console.log("👉 Google butonuna basıldı!");
      await GoogleSignin.hasPlayServices();

      // Oturumu temizle → hesap seçme ekranı garanti
      await GoogleSignin.signOut();

      // Hesap seçme ekranı
      const userInfo = await GoogleSignin.signIn({ prompt: "select_account" });
      console.log("🔎 Google userInfo:", userInfo);

      // idToken garantili almak için getTokens
      const { idToken } = await GoogleSignin.getTokens();

      if (!idToken) {
        console.log("❌ idToken alınamadı!");
        Alert.alert("Google Sign-In hatası", "idToken alınamadı!");
        return;
      }

      const googleCredential = GoogleAuthProvider.credential(idToken);
      await signInWithCredential(auth, googleCredential);

      console.log("✅ Google ile Firebase'e giriş yapıldı!");
      Alert.alert("Başarılı ✅", "Google ile Firebase'e giriş yapıldı!");
      dispatch(setIsAuth(true)); // RootNavigation MainTabs'e geçecek
    } catch (error) {
      console.error("❌ Google Sign-In Firebase error:", error);
      Alert.alert("Google Sign-In hatası", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.ustContainer}>
        <Image
          source={require("../../assets/images/amsterdam.png")}
          style={styles.ImageStyle}
          resizeMode="contain"
        />

        {/* Email */}
        <View style={styles.emailInputContainer}>
          <TextInput
            placeholder="E-posta adresinizi girin"
            value={email}
            onChangeText={(t) => dispatch(setEmail(t))}
            style={styles.emailInput}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <AntDesign name="mail" size={24} color="black" style={styles.iconInside} />
        </View>

        {/* Şifre */}
        <View style={styles.passwordInputContainer}>
          <TextInput
            placeholder="Parolanızı girin"
            style={styles.passwordInput}
            value={password}
            onChangeText={(t) => dispatch(setPassword(t))}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword((s) => !s)}>
            <AntDesign
              name={showPassword ? "eye" : "eyeo"}
              size={25}
              color="black"
              style={{position:'absolute',right:5,bottom:1}}
            />
          </TouchableOpacity>
        </View>

        {/* Giriş Yap */}
        <TouchableOpacity onPress={handleLogin} style={styles.girisYapButton}>
          <Text style={styles.textButton}>Giriş Yap</Text>
        </TouchableOpacity>

        {/* Şifremi Unuttum */}
        <TouchableOpacity
          onPress={() => Linking.openURL("https://kardoapp.com/kullanici/password/new")}
          style={styles.sifreYenileButton}
        >
          <Text style={styles.textSifreYenileButton}>Şifreni mi unuttun?</Text>
        </TouchableOpacity>
      </View>

      {/* Alt Kısım */}
      <View style={styles.altContainer}>
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>veya</Text>
          <View style={styles.line} />
        </View>

        {/* Google Login */}
        <View style={styles.storeIcon}>
          <TouchableOpacity onPress={handleGoogleLogin}>
            <Image
              source={require("../../assets/images/social_logo/google.png")}
              style={{ width: 40, height: 40 }}
            />
          </TouchableOpacity>
        </View>

        {/* Kayıt Ol */}
        <View style={styles.signUpContainer}>
          <Text style={{ fontSize: 16 }}>Hesabın yok mu?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
            <Text style={styles.cizgili}>Şimdi Kayıt Ol</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginPage;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" },
  ustContainer: { width: "80%", height: "40%", marginTop: 160 },
  ImageStyle: { width: "100%", height: 60, marginBottom: 40 },
  emailInput: {
    borderWidth: 0.4,
    borderRadius: 5,
    marginBottom: 15,
    width: "100%",
    height: 50,
    paddingHorizontal: 10,
  },
  passwordInput: {
    width: "100%",
    borderWidth: 0.4,
    borderRadius: 5,
    marginBottom: 25,
    height: 50,
    paddingHorizontal: 10,
  },
  girisYapButton: {
    width: "100%",
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "black",
    justifyContent: "center",
    marginBottom: 20,
  },
  textButton: { textAlign: "center", color: "white", fontSize: 20 },
  textSifreYenileButton: { textAlign: "center", fontSize: 17 },
  emailInputContainer: { flexDirection: "row", width: "100%", alignItems: "center" },
  iconInside: { position: "absolute", right: 5,top:15 },
  passwordInputContainer: { flexDirection: "row", width: "100%", alignItems: "center" },
  altContainer: { width: "80%", height: 400 },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 30,
    width: "90%",
    alignSelf: "center",
  },
  line: { flex: 1, height: 1.5, backgroundColor: "black" },
  dividerText: { marginHorizontal: 10, color: "black", fontSize: 16 },
  storeIcon: { flexDirection: "row", justifyContent: "center", marginTop: 30 },
  cizgili: {
    color: "#000",
    fontSize: 16,
    textDecorationLine: "underline",
    fontWeight: "500",
  },
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    marginTop: 30,
  },
});
