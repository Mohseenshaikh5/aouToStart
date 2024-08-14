import { Image, StyleSheet,View } from 'react-native';
import React, { useEffect } from 'react';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';

const Splash = ({navigation}) => {
  useEffect(()=>{
    setTimeout(()=>{
      navigation.navigate('WellCome')
    },3000)
  },[])
  return (
    <View style={styles.container}>
      <Image
        source={AppImage.autostradlogo}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:AppColors.white
  },
  image: {
    width: "80%",  
    height: 200,
  },
});
