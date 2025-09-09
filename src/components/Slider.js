import React from "react";
import{View,Image,StyleSheet,Dimensions} from "react-native";
import Swiper from "react-native-swiper";

const {width}=Dimensions.get("window");    
    
const Slider=()=>{
 

    return(
      <View style={styles.container}>
    <Swiper
     autoplay
     loop
     autoplayTimeout={4}
     duration={1500}
     showsPagination={false}
    //  dotStyle={styles.dot}
    //  activeDotStyle={styles.activeDot}
    >
   <Image
    source={require('../../assets/images/bannerLogos/banner1.png')}
     style={styles.sliderImage}
     resizeMode='contain'
    />   
       <Image
    source={require('../../assets/images/bannerLogos/banner2.png')}
     style={styles.sliderImage}
         resizeMode='contain'

    />    
      <Image
    source={require('../../assets/images/bannerLogos/banner3.png')}
     style={styles.sliderImage}
      resizeMode='contain'

    />    
      <Image
    source={require('../../assets/images/bannerLogos/banner4.png')}
     style={styles.sliderImage}
         resizeMode='contain'

    />    
      <Image
    source={require('../../assets/images/bannerLogos/banner5.png')}
     style={styles.sliderImage}
          resizeMode='contain'

    />    
    </Swiper>
      </View>
    );
}
export default Slider;

const styles=StyleSheet.create({
   container:{
    height:200,
     alignItems:'center',
     justifyContent:'center',
     marginBottom:30,
   },
    sliderImage: {
    width:width*0.8,
    height:200,
    resizeMode:'contain',
    borderRadius: 20,
    alignSelf:'center',
  
   },
    dot: {
    backgroundColor: "#ccc",
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
   activeDot: {
    backgroundColor: "black",
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },

});
