
import { ActivityIndicator,  Image,  StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
// import { Camera, useCameraDevice } from 'react-native-vision-camera';
import AppImage from '../../../../Constant/AppImage';
import AppColors from '../../../../Constant/AppColors';


const ScannerRetake = ({navigation,route}) => {
  const MainItem=route?.params?.item
  const conf=route?.params?.conf
  console.log("MainItem",MainItem)
const devices = useCameraDevice('back')
const camera = useRef(null)
const [imageData,setImageData]=useState({})
// const device=device
useEffect(()=>{
checkPermission()
},[]);
const checkPermission=async()=>{
  const newCameraPermission = await Camera.requestCameraPermission()
// const newMicrophonePermission = await Camera.requestMicrophonePermission()

console.log(newCameraPermission)
}
if (devices == null) return <ActivityIndicator/>
const takePicture=async()=>{
  try{
    const photo = await camera.current.takePhoto();
    console.log(photo);
    setImageData(photo)
  }catch(e){
    console.log("e",e)
  }
}
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      {/* <Camera
      ref={camera}
      photo={true}
      style={StyleSheet.absoluteFill}
      device={devices}
      isActive={true}
    /> */}
    <Image source={{uri:"file://"+MainItem?.path}}
      style={{height:'100%',width:'100%',resizeMode:'cover',position:'absolute'}}/>
    <Image source={AppImage.FullRetakeframe} style={{height:'100%',width:'100%',resizeMode:'cover',position:'absolute'}}/>

    

    <View style={{width:400,height:83,backgroundColor:AppColors.Delivey_to_me,flexDirection:'row',position:'absolute',bottom:0,justifyContent:'center',alignItems:'center',justifyContent:'space-evenly'}}>
   
    <TouchableOpacity onPress={()=>{navigation?.goBack()}} style={{width:100,height:39,backgroundColor:AppColors.white,borderRadius:30,alignItems:'center',justifyContent:'center',borderWidth:0.8,borderColor:AppColors.Line}}>
    <Text style={styles.text}>Retake</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>{navigation?.navigate('TouristVisaImport',{conf:conf})}} style={{width:100,height:39,backgroundColor:AppColors.white,borderRadius:30,alignItems:'center',justifyContent:'center',borderWidth:0.8,borderColor:AppColors.Line}}>
    <Text style={styles.text}>Import</Text>
    </TouchableOpacity>
    </View>
    </View>
    
  )
}

export default ScannerRetake

const styles = StyleSheet.create({
  text:{
    fontWeight:'500',
    fontSize:16,
    color:AppColors.Loginblack
    
  }
})
