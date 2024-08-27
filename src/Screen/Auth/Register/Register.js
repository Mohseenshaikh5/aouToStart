import {
  Image,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import AppColors from '../../../Constant/AppColors';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';
import {SafeAreaView} from 'react-native-safe-area-context';

const Register = ({navigation}) => {
  // const [password, setPassword] = useState('');
  // const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // const togglePasswordVisibility = () => {
  //   setIsPasswordVisible(!isPasswordVisible);
  // };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: AppColors.white}}>
      <ScrollView>
        {/* <View style={styles.container}> */}
        <View style={styles.logoContainer}>
          <View
            style={{
              backgroundColor: AppColors.Blue,
              paddingTop: 20,
              paddingBottom: 20,
            }}>
              <TouchableOpacity onPress={()=>navigation.goBack()}>
            <Image
              source={AppImage.back}
              style={{
                width: 17,
                height: 15,
                resizeMode: 'contain',
                marginLeft: 20,
                paddingBottom: 10,
               
              }}
              
              tintColor={AppColors.white}
            />
            </TouchableOpacity>

            <Image source={AppImage.Logo} style={styles.logo} />
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>
                Welcome to <Text style={styles.brandText}>autostrad</Text>
              </Text>
              <Text style={styles.subtitle}>
                continue with your credentials
              </Text>
            </View>
          </View>
          {/* </View> */}

          <View style={styles.formContainer}>
            <View
              style={{
                marginTop: 20,
                marginLeft: 5,
                marginRight: 5,
                marginBottom: 5,
              }}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={AppColors.Blue}
              />
            </View>
            <View style={{margin: 5}}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={AppColors.Blue}
              />
            </View>
            <View style={{margin: 5}}>
              <Text style={styles.label}>Email ID</Text>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={AppColors.Blue}
              />
            </View>
            <View style={{margin: 5}}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor={AppColors.Blue}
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
            <View style={{margin: 5}}>
              <Text style={styles.label}> Confirm Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor={AppColors.Blue}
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
            <TouchableOpacity
              style={styles.SignUpContainer}
              onPress={() => navigation.navigate('Login')}>
              {/* onPress={() => navigation.navigate('MyDrawer')}>  */}
              <Text style={styles.signupText}>
                Already have an account?{' '}
                <Text style={styles.signup}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  // container: {

  //   backgroundColor: AppColors.shineblue,
  // },
  logoContainer: {
    flex: 1,
  },
  logo: {
    height: 100,
    width: 74,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  welcomeContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  welcomeText: {
    color: AppColors.FullWhite,
    fontSize: 24,
    fontFamily: AppFonts.RubikSemiBold,
  },
  brandText: {
    color: AppColors.white,
    fontSize: 24,
    fontFamily: AppFonts.RubikBold,
  },
  subtitle: {
    color: AppColors.white,
    justifyContent: 'center',
    fontFamily: AppFonts.RubikMedium,
  },
  formContainer: {
    backgroundColor: AppColors.white,

    padding: 15,
    marginTop: 20,
    flexGrow: 1,
    justifyContent: 'center',
    marginHorizontal: 15,
  },

  label: {
    color: AppColors.Blue,
    fontFamily: AppFonts.RubikMedium,
    fontSize: 10,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.Blue,
    height: 35,
    paddingHorizontal: 10,
    fontSize: 12,
    fontFamily: AppFonts.RubikRegular,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.Blue,
    height: 35,
    paddingHorizontal: 10,
    paddingRight: 40,
    fontSize: 12,
    fontFamily: AppFonts.RubikRegular,
  },

  loginButton: {
    alignSelf: 'center',
    marginTop: 10,
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 35,
    borderRadius: 20,
    backgroundColor: AppColors.lightblue,
  },
  loginButtonText: {
    color: AppColors.white,
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
    paddingHorizontal: 50,
  },
  continueWithContainer: {
    alignItems: 'center',
    marginTop: 5,
  },
  continueWithText: {
    color: AppColors.black,
    fontFamily: AppFonts.RubikRegular,
    fontSize: 10,
  },
  SignUpContainer: {
    marginTop: 10,
    alignItems: 'center',
  },

  signupText: {
    color: AppColors.black,
    fontFamily: AppFonts.RubikRegular,
    fontSize: 12,
  },
  signup: {
    color: AppColors.faintblue,
    fontFamily: AppFonts.RubikRegular,
    fontSize: 12,
  },
});
