import { ActivityIndicator, Alert, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
// import { Camera, useCameraDevice } from 'react-native-vision-camera';
import AppColors from '../../../../Constant/AppColors';
import AppImage from '../../../../Constant/AppImage';

const EmiratesIDScanner = ({navigation,route}) => {
 const conf=route?.params?.conf
const devices = useCameraDevice('back')
const camera = useRef(null)
const [imageData,setImageData]=useState({})
// const device=devices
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
    // navigation?.navigate('ScannerRetake',{item:photo,item:item})
    navigation?.navigate('EmiratesIDRetake',{item:photo,conf:conf})
  }catch(e){
    console.log("e",e)
  }
}
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Camera
      ref={camera}
      photo={true}
      style={StyleSheet.absoluteFill}
      device={devices}
      isActive={true}
    />
    <Image source={AppImage.frame} style={{height:'100%',width:'100%',resizeMode:'cover',position:'absolute'}}/>

    

    <View style={{width:400,height:117,backgroundColor:AppColors.Delivey_to_me,flexDirection:'row',position:'absolute',bottom:0,justifyContent:'center',alignItems:'center',justifyContent:'space-evenly'}}>
    <View style={{width:100,height:39,backgroundColor:'white',borderRadius:30,alignItems:'center',justifyContent:'center',borderWidth:0.8,borderColor:AppColors.Line}}>
    <Text style={styles.text}>Cancle</Text>
    </View>
   
    <TouchableOpacity style={{width:65,height:65,borderRadius:40,alignItems:'center',justifyContent:'center',borderWidth:3,borderColor:'white'}} 
        onPress={()=>{takePicture()}}>
          {/* <Text style={{color:'white'}}>{conf}</Text> */}
    <View style={{width:50,height:50,backgroundColor:'white',borderRadius:40}}/>
    </TouchableOpacity>
    <View style={{width:100,height:39,backgroundColor:'white',borderRadius:30,alignItems:'center',justifyContent:'center',borderWidth:0.8,borderColor:AppColors.Line}}>
    <Text style={styles.text}>Scan</Text>
    </View>
    </View>
    </View>
    
    
  )
}

export default EmiratesIDScanner 

const styles = StyleSheet.create({
  text:{
    fontWeight:'500',
    fontSize:16,
    color:AppColors.Loginblack
    
  }
})