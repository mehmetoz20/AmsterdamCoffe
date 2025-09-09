import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, Button } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function QRScannerPage() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission) {
      requestPermission(); // uygulama açılınca izin iste
    }
  }, [permission]);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    alert(`QR Kod Okundu!\nTip: ${type}\nData: ${data}`);
  };

  if (!permission) {
    return <Text>Kamera izni isteniyor...</Text>;
  }
  if (!permission.granted) {
    return <Text>Kamera erişim izni yok.</Text>;
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back" // ✅ artık 'back' string ile
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"], // ✅ sadece QR kodları tara
        }}
      />

      {scanned && (
        <Button title="Tekrar Tara" onPress={() => setScanned(false)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-end",
  },
});
