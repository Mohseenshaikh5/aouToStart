import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppImage from '../Constant/AppImage'

const CustomHeader = () => {
  return (
    <View style={{}}>
    <View style={{width:'100%',height:60,backgroundColor:'white',flexDirection:'row',justifyContent:"space-between",
        marginTop:30
    }}> 
      <Image 
       source={AppImage.Burger}
       style={{marginLeft:10}}
       
       

      />
       <Image  
        source={AppImage.autostradlogo}
        style={{width:'40%',height:37,resizeMode:'center'}}
        />
      <Image
       source={AppImage.Language}
       style={{marginRight:10}}
       />
       
    </View>
    </View>
  )
}

export default CustomHeader

const styles = StyleSheet.create({})