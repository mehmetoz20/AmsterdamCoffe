import React,{useEffect, useState} from 'react';
import { View, Text, StyleSheet,Dimensions,ImageBackground, Button, Pressable} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { useIsFocused } from "@react-navigation/native";


const {width}=Dimensions.get("window");    
 const images = {
  coffee: require("../../assets/images/cardLogos/coffee.png"),
  sandwich: require("../../assets/images/cardLogos/sandwich.png"),

};



const Cards = ({src,text1,text2,text3,fiyat1,fiyat2,navigationAdress}) => {
const navigation = useNavigation();
const [isPressed,setIsPressed]=useState(false); 
const isFocused = useIsFocused();

useEffect(()=>{
 if(isFocused){
  setIsPressed(false);
 }
},[isFocused]);


const handlePressed=()=>{
  setIsPressed(true);
  navigation.navigate(navigationAdress);
}

  
  return (
    <View style= {styles.container}>
     <Pressable 
     onPress={handlePressed}
     > 
        <ImageBackground
    source={images[src]}
     style={[styles.image,isPressed&&styles.grayCard]}
     imageStyle={{borderRadius:10}}>


      <View style={styles.textContaniner}>
         <Text style={styles.text}>{text1}</Text>
     <Text style={styles.text}>{text2}</Text>
     <Text style={styles.text2}>{text3} </Text>
      </View>
      <View style={styles.indirimContainer}>
        <Pressable style={styles.aboneOlButton}>
        <Text style={styles.aboneOlText}>Abone Ol</Text>
      </Pressable>
      <Text style={{color:'white',fontWeight:'bold',fontSize:15}}>{fiyat1} TL</Text>
      <Text style={{color:'lightgray',fontSize:15,textDecorationLine:'line-through'}}>{fiyat2} TL</Text>
      </View>
      </ImageBackground>
      </Pressable> 
    </View>
  );
};

export default Cards;

const styles = StyleSheet.create({
  container: {
    width:width*0.8,
    height:120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:40,
    
  },
  text:{
   color:'white',
   fontSize:16,
   fontWeight:'bold',
  },
    text2:{
   color:'white',
   fontSize:13,
   fontWeight:'bold',
  },
  image:{
    width:width*0.8,
    height:138,
  },
  textContaniner:{
    marginTop:20,
    marginLeft:8,
  },
  aboneOlButton:{
  borderWidth:1,
  borderRadius:8,
  width:80,
  height:30,
  backgroundColor:'white',
  alignItems:'center',
  justifyContent:'center',
 
  },
  aboneOlText:{
  fontSize:15,
  },
  indirimContainer:{
    gap:5,
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'start',
  marginLeft:7,
  marginTop:10,
  },
  grayCard:{
 opacity:0.4,
  },
});
