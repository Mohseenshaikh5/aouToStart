
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AppColors from '../../../Constant/AppColors'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppImage from '../../../Constant/AppImage'
import BackButton from '../../../Components/BackButton'
import BottomTab from '../../../Components/BottomTab'

const Password = ({navigation}) => {
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  return (
    <View style={styles.container}>
            <BackButton navigation={navigation} />

      <View style={styles.outerContainer}>
        <View style={styles.innerContainer}>
          <View style={styles.heading}>
            <Text style={styles.headingText}>Password</Text>
          </View>
          
          <View style={styles.inputField}>
            <View style={styles.labelContainer}> 
              <Text style={styles.label}>Current Password</Text>
            </View>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor={AppColors.gray}
                onChangeText={setPassword}
                value={password}
                secureTextEntry={!isPasswordVisible}
              />
              <TouchableOpacity onPress={togglePasswordVisibility} style={styles.eyeIconContainer}>
                <Image
                  style={styles.eyeIcon}
                  source={isPasswordVisible ? AppImage.eyeon : AppImage.eyeoff}
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('ResetPassword')}> 
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Edit Password</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <BottomTab/>
    </View>
  )
}

export default Password

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.offwhite,
  },
  outerContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 10,
  },
  innerContainer: {
    width: '91%',
    // backgroundColor: AppColors.white,
    borderRadius: 13,
    alignItems: 'center',
    paddingVertical: 20,
  },
  inputField: {
    width: '100%',
    paddingHorizontal: 20,
    
   
    // marginTop: 12,
  },
  headingText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.blue,
  },
  heading: {
    // marginBottom: 20,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
   
    // marginTop: 10,
  },
  passwordInput: {
    flex: 1,
    backgroundColor: AppColors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.grey,
    height: 35, 
    paddingHorizontal: 15,
    borderColor:AppColors.blue

  },
  eyeIconContainer: {
    position: 'absolute',
    right: 10,
  },
  eyeIcon: {
    width: 23,
    height: 15,
  },
  label: {
    fontWeight: '500',
    fontSize: 10,
    color: AppColors.blue,
  },
  labelContainer: {
    padding: 5,
    
  },
  loginButton: {
    alignSelf: 'center',
    marginTop: 20,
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
