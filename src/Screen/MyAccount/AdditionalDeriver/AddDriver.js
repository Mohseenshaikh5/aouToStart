
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppColors from '../../../Constant/AppColors'
import AppImage from '../../../Constant/AppImage'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import BottomTab from '../../../Components/BottomTab'

const AddDriver = ({navigation}) => {
 
  return (
    <View style={styles.container}>
       <CustomeHeaderBack backgroundColor={AppColors.white} title={''}
  titleColor={AppColors.white} titlestyle={{fontWeight:600,fontSize:16}}
  rightBtn={
    <TouchableOpacity
  // style={{backgroundColor:'burlywood'}}
    onPress={()=>{
      navigation.goBack()
    }}
    >
    <Image
    source={AppImage.Language}
    style={{height:15,width:17,marginRight:10,tintColor:AppColors.shineblue}}
    />
     
    </TouchableOpacity>
  }
  />
  <View style={{
    flex:1,
    // backgroundColor:AppColors.white, 
    justifyContent: 'center',
    alignItems: 'center'}}>
      <View style={styles.blueView}>
        <View style={styles.redView}>
        <TouchableOpacity onPress={() => navigation.navigate('Account')}>
              <Image
                source={AppImage.sign}
                style={styles.image}
              />
            </TouchableOpacity>
          {/* <TouchableOpacity >
          <Image
            source={AppImage.sign}
            style={styles.image}
          />
         </TouchableOpacity> */}
        </View>
        <View style={{justifyContent:'center',alignItems:'center'}}>
          
            <Text style={styles.text}>Drive Data Not Found!!</Text>
            <Text  style={styles.textContainer}>( Continue with Adding New Driver Details )</Text>
            </View>
          
          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('AdditionalDriverDetails')}> 
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Add New Driver</Text>
              </View>
            </TouchableOpacity>
      </View>
      </View>
      {/* <BottomTab
      /> */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:AppColors.offwhite
  },
  blueView: {
    height: 153,
    width: 300,
    backgroundColor: AppColors.shineblue,
    // justifyContent: 'center',
    //  alignSelf:'flex-end'
    borderRadius:20,
    marginBottom:30,
    
  },
  redView: {
    width: 20,
    height: 20,
    backgroundColor:AppColors.Blue, 
    justifyContent:'center',
    alignItems:'center',
    borderRadius:50,
    alignSelf:'flex-end',
    marginHorizontal:25,
    marginVertical:10,
    borderWidth:1,
    borderColor:AppColors.white


  },
  image: {
    width: 7,
    height: 7,
  },
  text:{
fontWeight:'600',
fontSize:24,
color:AppColors.white
  },
  textContainer:{
    fontWeight:'500',
fontSize:12,
color:AppColors.lightblue
  },
  loginButton: {
    alignSelf: 'center',
    marginTop: 10,
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.lightblue,
    width: 162,
  },
  loginButtonText: {
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '600',
  },
})

export default AddDriver
