import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const InformationAndAssignmentPage = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bize Ulaşın</Text>
      </View>

      {/* İletişim */}
      <View style={styles.iletisimContainer}>
        <Text style={styles.sectionTitle}>İletişim</Text>
        <View style={styles.iletisimBilgileriContainer}>
          <Text style={styles.boldText}>Adres</Text>
          <Text>Çamlaraltı mah. 6017 Sk. No:5</Text>
          <Text>20160 Pamukkale/Denizli</Text>

          <Text style={[styles.boldText, { marginTop: 20 }]}>Telefon</Text>
          <Text>0(258) 244 00 34</Text>
        </View>
      </View>

      {/* Sözleşmeler */}
      <View style={styles.sozlesmelerContainer}>
        <Text style={styles.sectionTitle}>Sözleşmeler</Text>
        <View style={styles.informationButtons}>
          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://kardoapp.com/mesafeli-satis")
            }
            style={styles.buttonStyle}
          >
            <Text style={styles.buttonText}>Mesafeli Satış Sözleşmesi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://kardoapp.com/gizlilik-politikasi")
            }
            style={styles.buttonStyle}
          >
            <Text style={styles.buttonText}>
              Gizlilik ve Güvenlik Politikası
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://kardoapp.com/iptal-iade-sozlesmesi")
            }
            style={styles.buttonStyle}
          >
            <Text style={styles.buttonText}>İptal & İade Koşulları</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://kardoapp.com/teslimat-bilgisi")
            }
            style={styles.buttonStyle}
          >
            <Text style={styles.buttonText}>
              Teslimat Süre & Gün Bilgisi
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default InformationAndAssignmentPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5", // Açık gri arkaplan
  },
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
  iletisimContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
  },
  iletisimBilgileriContainer: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    backgroundColor: "white",
    padding: 12,
    marginTop: 10,
  },
  sozlesmelerContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
    color: "black",
  },
  boldText: {
    fontWeight: "bold",
    color: "black",
  },
  buttonStyle: {
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    height: 45,
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: "white",
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 15,
    color: "black",
  },
  informationButtons: {
    marginTop: 5,
  },
});
