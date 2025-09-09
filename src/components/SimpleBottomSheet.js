import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from "react-native";

const SimpleBottomSheet = ({visible1,onClose}) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      

      {/* BottomSheet */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        {/* Arka plan */}
        <Pressable style={styles.overlay} onPress={()=>onClose}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Ben bir Bottom Sheet’im 🎉</Text>
            <Text>Buraya istediğin içerikleri koyabilirsin</Text>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default SimpleBottomSheet;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  openButton: {
    backgroundColor: "tomato",
    padding: 15,
    borderRadius: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)", // saydam arka plan
    justifyContent: "flex-end", // alttan çıksın
  },
  sheet: {
    backgroundColor: "white",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 200,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: "black",
    padding: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
});
