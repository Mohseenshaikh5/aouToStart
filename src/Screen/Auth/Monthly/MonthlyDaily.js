import { Image, StyleSheet, Text, View,TouchableOpacity, ImageBackground} from 'react-native'
import React, { useEffect, useState } from 'react'
import AppColors from '../../../Constant/AppColors'
import AppImage from '../../../Constant/AppImage'


const DailyMonthly = () => {
  const [isActive,setIsActive]=useState(1)

  useEffect(()=>{
    // Splash.hide();
  },[])
  return (
    <View style={{flex:1,padding:20}}>
      <TouchableOpacity style={{height:78,backgroundColor:AppColors.faintblue,borderRadius:20,flexDirection:'row'}}>
        
       
        {isActive==1?
         <View style={{width:'100%',position:'absolute',height:60,alignItems:'flex-start'}}>
         <View style={{height:60,width:'55%'}}>
       <ImageBackground
       source={AppImage?.leftcorner}
       style={{height:'100%',width:'100%'}}
       resizeMode='stretch'
       /> 
       </View>
       </View>:
       <View style={{width:'100%',position:'absolute',height:60,alignItems:'flex-end'}}>
       <View style={{height:60,width:'55%'}}>
     <ImageBackground
     source={AppImage?.rightcorner}
     style={{height:'100%',width:'100%'}}
     resizeMode='stretch'
     /> 
     </View>
     </View> 
      }
             
        <TouchableOpacity onPress={()=>{setIsActive(1)}} style={{height:'100%',width:'50%',alignItems:'center',justifyContent:'center'}}>
        <Text style={{color:'white'}}>Daily</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>{setIsActive(2)}}  style={{height:'100%',width:'50%',borderColor:'grey',alignItems:'center',justifyContent:'center'}}>
        <Text style={{color:'black'}}>Monthly</Text>
        </TouchableOpacity>
      </TouchableOpacity>
     
    </View>
  )
}

export default DailyMonthly