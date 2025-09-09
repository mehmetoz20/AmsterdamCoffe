import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Kampanyalar = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* 🟢 Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kampanyalar</Text>
      </View>

      {/* 🟢 İçerik */}
      <View style={styles.content}>
        <Text>Aktif Kampanya Bulunmamakta</Text>
      </View>
    </SafeAreaView>
  );
};

export default Kampanyalar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    width: '100%',
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 16, // soldan boşluk
    backgroundColor: 'white',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'left', // başlık sola hizalı
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
