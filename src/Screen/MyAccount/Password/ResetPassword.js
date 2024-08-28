
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import BottomTab from '../../../Components/BottomTab'
import AppImage from '../../../Constant/AppImage'
import BackButton from '../../../Components/BackButton'
import AppColors from '../../../Constant/AppColors'

const ResetPassword = ({ navigation }) => {
  return (
   

    <View style={styles.container}>
      {/* <CustomeHeaderBack 
        backgroundColor={AppColors.white}
        title={' '}
        titleColor={AppColors.white}
      /> */}
      {/* <BackButton/> */}
      <BackButton navigation={navigation} />
      {/* <TouchableOpacity style={{width:'100%',height:40,marginLeft:10,backgroundColor:AppColors.offwhite}}onPress={()=>{navigation.goBack()}}>
        <Image
          source={AppImage.leftarrow}
          style={styles.arrow}
        />
        </TouchableOpacity> */}
      <View style={styles.outerContainer}>
        <View style={styles.innerContainer}>
          <View style={styles.heading}>
            <Text style={styles.headingText}>Reset Password</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Current Password</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>New Password</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Confirm New Password</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Billing')}>
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Save Change</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.goBack()}>
              <View style={styles.cancelButtonContent}>
                <Text style={styles.loginButtonText}>Cancel</Text>
              </View>
            </TouchableOpacity>
          </View>
          {/* <View style={{flexDirection:'row',top:10}}>
            <TouchableOpacity style={[styles.loginButton]} 
            // onPress={() => navigation.navigate('Billing')}
            > 
              <View style={styles.loginButtonContent}>
                <Text style={[styles.loginButtonText,{color:AppColors.black}]}>Save Change</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.loginButton]} 
            // onPress={() => 
            //   navigation.navigate('Billing')}
              > 
              <View style={[styles.loginButtonContent,{backgroundColor:'white'}]}>
                <Text style={[styles.loginButtonText,{color:AppColors.Iebony}]}>Cancle</Text>
              </View>
            </TouchableOpacity>
            </View> */}
        </View>
      </View>
      <BottomTab/>
    </View>
  )
}

export default ResetPassword

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
  outerContainer: {
    flex: 1,
    backgroundColor:AppColors.offwhite,
    alignItems: 'center',
    paddingTop: 10,
  },
  innerContainer: {
    width: '91%',
    // backgroundColor: AppColors.shineblue,
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: 20,
    // marginTop:5
  },
  heading: {
    
  },
  headingText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.blue,
  },
  inputGroup: {
    //  marginTop: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  labelContainer: {
    marginVertical: 7,
  },
  label: {
    color: AppColors.blue,
    fontWeight: '500',
    fontSize: 10,
  },
  inputWrapper: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
  },
  input: {
    height: 35,
    padding: 9,
    borderRadius: 20,
    borderColor:AppColors.blue,
    borderWidth:1

  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-evenly',
    width: '100%',
  },
  loginButton: {
    width: '45%',
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.blue,
  },
  cancelButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.lightblue,
  },
  loginButtonText: {
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  // arrow: {
  //   width: 17,
  //   height: 15,
  //   //  marginRight: 17, 
  //   marginTop:20
  // },
})
