import {
  Image,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform
} from 'react-native';
import React from 'react';
import AppColors from '../../../Constant/AppColors';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';
import {SafeAreaView} from 'react-native-safe-area-context';
import { platform } from 'process';

const Register = ({navigation}) => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: AppColors.white}}>
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.logoContainer}>
          <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={AppImage.back}
                style={styles.backIcon}
                tintColor={AppColors.white}
              />
            </TouchableOpacity>

            <Image source={AppImage.Logo} style={styles.logo} />
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>
                Welcome to <Text style={styles.brandText}>autostrad</Text>
              </Text>
              <Text style={styles.subtitle}>continue with your credentials</Text>
            </View>
          </View>

          <View style={styles.formContainer}>
          {[
  { label: 'Name', placeholder: 'Enter your name' },
  { label: 'Username', placeholder: 'Enter your username' },
  { label: 'Email ID', placeholder: 'Enter your email' },
  { label: 'Password', placeholder: 'Enter your password', secure: true },
  { label: 'Confirm Password', placeholder: ' Enter your Confirm  password', secure: true }
].map((item, index) => (
  <View key={index} style={styles.inputContainer}>
    <Text style={styles.label}>{item.label}</Text>
    <TextInput
      style={styles.input}
      placeholder={item.placeholder}
      placeholderTextColor={AppColors.Blue}
      secureTextEntry={item.label.toLowerCase().includes('password')}
    />
  </View>
))}


            <TouchableOpacity style={styles.loginButton} onPress={()=>navigation.navigate("MyDrawer")}>
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Create Account</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.SignUpContainer}
              onPress={() => navigation.navigate('Login')}>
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
  logoContainer: {
    flex: 1,
  },
  headerContainer: {
    backgroundColor: AppColors.Blue,
    paddingVertical: 20,
  },
  backIcon: {
    width: 17,
    height: 15,
    resizeMode: 'contain',
    marginLeft: 20,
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
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 15,
  },
  inputContainer: {
    marginVertical: 5,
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

    
    paddingHorizontal: 10,
    fontSize: 12,
    fontFamily: AppFonts.RubikRegular,
    paddingVertical: Platform.OS === 'ios' ? 10 : 3,

  },
  loginButton: {
    alignSelf: 'center',
    marginTop: 20,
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
    color: "#349FD8",
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
  },
});
