import { StyleSheet, Text, View,Image,TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import AppImage from '../../../Constant/AppImage'
import AppColors from '../../../Constant/AppColors'

const Offers = () => {
  const [isActiveTab,setIsActiveTab]=useState(1)
  return (
     <View style={{flex:1}}>
      <View style={{height:'80%',width:'100%',backgroundColor:AppColors.white}}>
      <View style={{alignItems:'center'}}>
      <Text style={{color:AppColors.blue,fontWeight:700,fontSize:14}}>Additional Driver Details</Text>
    </View>
    
    <View>
    <View style={styles.imageContainer}>
          <Image
            source={AppImage.plus}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Add Home country Driving License</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </View>
   
    <View style={{height:0.8,width:'70%',backgroundColor:AppColors.Line,marginLeft:55}}>
        </View>
    
    <View style={styles.imageContainer}>
          <Image
            source={AppImage.plus}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Add Home country Driving License</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </View>
        <View style={{height:0.8,width:'70%',backgroundColor:AppColors.Line,marginLeft:55}}>
        </View>
        <View style={styles.imageContainer}>
          <Image
            source={AppImage.plus}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Add Home country Driving License</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </View>
    </View>
    </View>
    </View>
   
    
  )
}

export default Offers
const styles = StyleSheet.create({
  imageContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding:15
  },
  image: {
    width: 24,
    height: 24,
    marginLeft:10
  },
  caretImage: {
    width: 14,
    height: 13,
    marginRight:20,
    color:AppColors.Tab,
  },
  textWrapper: {
    marginLeft:8,
    flex: 1, 
  },
  text:{
fontWeight:'500',
fontSize:14,
color:AppColors.Tab
  },
})
