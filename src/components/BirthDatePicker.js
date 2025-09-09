import React, { useState } from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Ionicons from '@expo/vector-icons/Ionicons';

const BirthDatePicker = ({ value, onChange }) => {
  const [isVisible, setIsVisible] = useState(false);

  const showPicker = () => setIsVisible(true);
  const hidePicker = () => setIsVisible(false);

  const handleConfirm = (date) => {
    const formatted = date.toLocaleDateString("tr-TR"); 
    onChange(formatted); 
    hidePicker();
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput 
        placeholder="Doğum tarihiniz" 
        placeholderTextColor="gray" 
        style={styles.input}
        value={value}         // seçilen tarih burada gösterilecek
        editable={false}      // manuel yazı yazmayı engelle
      />

      <Pressable onPress={showPicker}>
        <Ionicons name="calendar-outline" size={20} color="black" />
      </Pressable>

      <DateTimePickerModal
        isVisible={isVisible}
        mode="date"
        maximumDate={new Date()} 
        minimumDate={new Date(1900, 0, 1)}
        locale="tr-TR"
        confirmTextIOS="Seç"
        cancelTextIOS="İptal"
        onConfirm={handleConfirm}
        onCancel={hidePicker}
      />
    </View>
  );
};

export default BirthDatePicker;

const styles = StyleSheet.create({
  inputContainer: {
    width: "80%",
    height: 50,
    borderWidth: 0.5,
    borderRadius: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});

