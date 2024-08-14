import { StyleSheet, Text, View,TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import AppColors from '../../../Constant/AppColors'
import AppImage from '../../../Constant/AppImage'

const Booking = () => {
  
   const [isActiveTab,setIsActiveTab]=useState(1)
  return (
    <View style={{flex:1,alignSelf:'center'}}>
    
        <View style={{height:35,width:347,backgroundColor:AppColors.Blue,flexDirection:'row',padding:10,borderRadius:20,alignItems:'center',justifyContent:'space-between'}}>  
      <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:105,backgroundColor:isActiveTab==1?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
      <Text style={[styles.text,{color:isActiveTab==1?'black':'white'}]}>Resident UAE</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:105,backgroundColor:isActiveTab==2?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={[styles.text,{color:isActiveTab==2?'black':'white'}]}>GCC National</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(3)} style={{width:105,backgroundColor:isActiveTab==3?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={[styles.text,{color:isActiveTab==3?'black':'white'}]}>Other National</Text> 
    </TouchableOpacity>
</View>
<View style={{flexDirection:'row', margin:20,width:'100%'}} >
      <View style={styles.textWrapper}>
            <Text style={styles.text}>Add Home country Driving License</Text>
          </View>
          <View style={{}}>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
          </View>

        </View>
        </View>  
          
             
  )
}

export default Booking

const styles = StyleSheet.create({
  text:{
   
    fontWeight:'600',
    fontSize:12
  },
  textWrapper: {
   
    flexDirection:'row'
  },
  caretImage:{
    width:12,
    height:8,
    top:5,
    
    

  
  }
  
})