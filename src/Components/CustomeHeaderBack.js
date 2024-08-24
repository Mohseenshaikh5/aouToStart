// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React from 'react'
// import { useNavigation } from '@react-navigation/native';

// const CustomeHeaderBack = ({backgroundColor,title,titleColor}) => {
//     const navigation=useNavigation()
//   return (
   
//     <View style={{width:'100%',height:60,backgroundColor:backgroundColor}}>
//       <TouchableOpacity
//       onPress={()=>{
//         navigation.goBack()
//       }}
//       style={{height:20,width:20,backgroundColor:'green'}}></TouchableOpacity>
//       <Text style={{color:titleColor}}>{title}</Text>
//       <TouchableOpacity
//       onPress={()=>{
//         alert('edit')
//       }}
//       style={{height:20,width:20,backgroundColor:'green'}}></TouchableOpacity>
//     </View>
//   )
// }

// export default CustomeHeaderBack

// const styles = StyleSheet.create({})
import { StyleSheet, Text, TouchableOpacity, View,Image} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import AppImage from '../Constant/AppImage';
import AppColors from '../Constant/AppColors';


const CustomeHeaderBack = ({backgroundColor,title,titleColor,rightBtn}) => {
    const navigation=useNavigation()
  return (
   
    <View style={{width:'100%',height:60,backgroundColor:backgroundColor,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <TouchableOpacity
 
      onPress={()=>{
        navigation.goBack()

      }}
        
      
      >
      <Image
      source={AppImage.arrow}
      style={{height:15,width:17,marginLeft:10,tintColor:title?AppColors?.white:AppColors?.shineblue}}
      />
       
      </TouchableOpacity>
      {title?
         <View >
         <Text style={[{color:titleColor}]}>{title}</Text>
         </View>:
            <View style={{height:60,width:230}}>
              <Image source={AppImage.autostradlogo} style={{width:'100%',height:'100%',resizeMode:'contain'}}/>
            </View>
    }
   
      
      {rightBtn??<View></View>} 
      {/* <TouchableOpacity
      onPress={()=>{
        alert('edit')
      }}
      style={{height:20,width:20,backgroundColor:'green'}}>
        
      </TouchableOpacity> */}
      </View>
    // </View>
  )
}

export default CustomeHeaderBack

const styles = StyleSheet.create({})