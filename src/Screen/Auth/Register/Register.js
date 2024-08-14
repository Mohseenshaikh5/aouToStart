import { Image, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import AppColors from '../../../Constant/AppColors';
import AppImage from '../../../Constant/AppImage';

const Register = ({navigation}) => {
  // const [password, setPassword] = useState('');
  // const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  
  // const togglePasswordVisibility = () => {
  //   setIsPasswordVisible(!isPasswordVisible);
  // };
  
  return (
    <View style={{ flex: 1,backgroundColor: AppColors.shineblue}}>
      {/* <View style={styles.container}> */}
        <View style={styles.logoContainer}>
          <Image source={AppImage.Logo} style={styles.logo} />
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>
              Welcome to <Text style={styles.brandText}>autostrad</Text>
            </Text>
            <Text style={styles.subtitle}>continue with your credentials</Text>
          </View>
        {/* </View> */}

        <View style={styles.formContainer}>
          <View style={{marginTop:20,marginLeft:5,marginRight:5,marginBottom:5}}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={AppColors.gray}
            />
          </View>
          <View style={{margin:5}}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={AppColors.gray}
            />
          </View>
          <View style={{margin:5}}>
            <Text style={styles.label}>Email ID</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={AppColors.gray}
            />
          </View>
          <View style={{margin:5}}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor={AppColors.gray}
                // onChangeText={setPassword}
                // value={password}
                secureTextEntry={true}
              />
              {/* <TouchableOpacity onPress={togglePasswordVisibility} style={styles.eyeIconContainer}>
                <Image
                  style={styles.eyeIcon}
                  source={isPasswordVisible ? AppImage.eyeon : AppImage.eyeoff}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText}>Forget Password</Text>
          </View>

          <TouchableOpacity style={styles.loginButton}>
            <View style={styles.loginButtonContent}>
              <Text style={styles.loginButtonText}>Log in</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.continueWithContainer}>
            <Text style={styles.continueWithText}>or</Text>
          </View>

          <View style={styles.FacebookContainer}>
          <View>
              <Image
              source={AppImage.Facebook}
              style={styles.icon}

              /> */}
           {/* </View> 
            
            <View style={{marginLeft:17}}>
              <Text style={styles.AuthButtonText}>Sign in with Facebook</Text>
              </View>
             
            </View>
          <View style={styles.GoogleContainer}>
          <View>
              <Image
              source={AppImage.Google}
              style={styles.GoogleIcon}

              />
           </View>  
            <View style={{marginLeft:17}}>
              <Text style={styles.GooglButtonText}>Sign in with Google</Text>
              </View>
            </View>
          <View style={styles.AppleContainer}>
          <View>
              <Image
              source={AppImage.Apple}
              style={styles.AppleIcon}

              />
           </View>  
            <View style={{marginLeft:17}}>
              <Text style={styles.AuthButtonText}>Sign in with Apple</Text>
              </View>
            /</View>
            */}
          </View>
          

          </View>
          <View style={{margin:5}}>
            <Text style={styles.label}> Confirm Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor={AppColors.gray}
                // onChangeText={setPassword}
                // value={password}
                secureTextEntry={true}
              />
              </View>
              </View>
              <TouchableOpacity style={styles.loginButton}>
            <View style={styles.loginButtonContent}>
              <Text style={styles.loginButtonText}>Create Account</Text>
            </View>
          </TouchableOpacity>
        {/* </View> */}
        <TouchableOpacity style={ styles.SignUpContainer}> 
         {/* onPress={() => navigation.navigate('MyDrawer')}>  */}
          <Text style={styles.signupText}>Don't have an account? <Text style={styles.signup}>Sign In</Text></Text>
       </TouchableOpacity>
      </View>
    </View>
   </View>
  );
};

export default Register;

const styles = StyleSheet.create({
  // container: {
    
  //   backgroundColor: AppColors.shineblue,
  // },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
     marginTop: 60,
  
  },
  logo: {
    height: 100,
    width: 74,
  },
  welcomeContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  welcomeText: {
    color: AppColors.FullWhite,
    fontSize: 24,
    fontWeight: '500',
  },
  brandText: {
    color: AppColors.white,
    fontSize: 24,
    fontWeight: '600',
  },
  subtitle: {
    color: AppColors.white,
    justifyContent: 'center',
  },
  formContainer: {
     height: '59%',
    width: '90%',
    backgroundColor: AppColors.white,
    borderRadius: 10,
    padding: 15,
    margin: 10,
    alignSelf: 'center',
  },
  
  label: {
    color: AppColors.Blue,
     fontWeight: '500',
     fontSize: 10,
    marginBottom: 5,
    
    
  },
  input: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.grey,
    height: 35,
    paddingHorizontal: 10,
    fontSize: 12,
    fontWeight: '400',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.grey,
    height: 35,
    paddingHorizontal: 10,
    paddingRight: 40,  
    fontSize: 12,
    fontWeight: '400',
  },
  
  
  loginButton: {
    width: '50%',
    alignSelf: 'center',
    marginTop:5
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.golden,
    width: 162,
  },
  loginButtonText: {
    color: AppColors.Loginblack,
    fontSize: 12,
    fontWeight: '600',
  },
  continueWithContainer: {
    alignItems: 'center',
    marginTop: 5,
  },
  continueWithText: {
    color: AppColors.black,
    fontWeight: '400',
    fontSize: 10,
  },
  SignUpContainer:{
  marginTop:10,
  alignItems:'center'
  },
 
  signupText:{
    color:AppColors.black,
    fontWeight:'500',
    fontSize:12

  },
  signup:{
    color:AppColors.faintblue,
    fontWeight:'500',
    fontSize:12
  }
});
