// import {
//   Image,
//   StyleSheet,
//   Text,
//   View,
//   TextInput,
//   TouchableOpacity,
//   SafeAreaView,
//   ScrollView,
// } from 'react-native';
// import React, {useState} from 'react';
// import AppColors from '../../../Constant/AppColors';
// import AppImage from '../../../Constant/AppImage';
// import AppFonts from '../../../Constant/AppFonts';

// const Login = ({navigation}) => {
//   const [password, setPassword] = useState('');
//   const [isPasswordVisible, setIsPasswordVisible] = useState(false);

//   const togglePasswordVisibility = () => {
//     setIsPasswordVisible(!isPasswordVisible);
//   };

//   return (
//     <SafeAreaView style={{flex: 1, backgroundColor: AppColors.shineblue}}>
//       {/* <View style={styles.container}> */}
//       <ScrollView>
//       <View style={styles.logoContainer}>
//         <Image source={AppImage.Logo} style={styles.logo} />
//         <View style={styles.welcomeContainer}>
//           <Text style={styles.welcomeText}>
//             Welcome to <Text style={styles.brandText}>autostrad</Text>
//           </Text>
//           <Text style={styles.subtitle}>continue with your credentials</Text>
//         </View>
//         {/* </View> */}
 
//         <Text style={styles.label}>Email ID</Text>
//         <View style={styles.inputField}>
//           <TextInput
//             style={styles.input}
//             placeholder=" Enter Email"
//             placeholderTextColor={AppColors.Tab}
//           />
//         </View>
//         <Text style={styles.label}>Password</Text>
//         <View style={styles.inputField}>
//           <View style={styles.passwordContainer}>
//             <TextInput
//               style={styles.passwordInput}
//               placeholder="Enter your password"
//               placeholderTextColor={AppColors.Tab}
//               onChangeText={setPassword}
//               value={password}
//               secureTextEntry={!isPasswordVisible}
//             />
//             <TouchableOpacity
//               onPress={togglePasswordVisibility}
//               style={styles.eyeIconContainer}>
//               <Image
//                 style={styles.eyeIcon}
//                 source={isPasswordVisible ? AppImage.eyeon : AppImage.eyeoff}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>

//         <TouchableOpacity 
//         onPress={() => navigation.navigate("ResetPassword")}
//          style={styles.forgotPasswordContainer}>
//           <Text style={styles.forgotPasswordText}>Forget Password</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.loginButton}
//           onPress={() => navigation.navigate('MyDrawer')}>
//           <View style={styles.loginButtonContent}>
//             <Text style={styles.loginButtonText}>Log in</Text>
//           </View>
//         </TouchableOpacity>

//         <View style={styles.continueWithContainer}>
//           <Text style={styles.continueWithText}>or</Text>
//         </View>

//         {/* <View style={styles.FacebookContainer}>
//           <View>
//             <Image source={AppImage.Facebook} style={styles.icon} />
//           </View> */}

//           {/* <View style={{marginLeft: 17}}>
//             <Text style={[styles.AuthButtonText,{color:"#1F366C"}]}>Sign in with Facebook</Text>
//           </View>
//         </View>
//         <View style={styles.GoogleContainer}>
//           <View>
//             <Image source={AppImage.Google} style={styles.GoogleIcon} />
//           </View>
//           <View style={{marginLeft: 17}}>
//             <Text style={styles.GooglButtonText}>Sign in with Google</Text>
//           </View>
//         </View>
//         <View style={styles.AppleContainer}>
//           <View>
//             <Image source={AppImage.Apple} style={styles.AppleIcon} />
//           </View>
//           <View style={{marginLeft: 17}}>
//             <Text style={styles.AuthButtonText}>Sign in with Apple</Text>
//           </View> */}
//         {/* </View> */}

//         <TouchableOpacity
//           style={styles.SignUpContainer}
//           onPress={() => navigation.navigate('Register')}>
//           <Text style={styles.signupText}>
//           Don’t have an account?  <Text style={styles.signup}>Sign Up</Text>
//           </Text>
//         </TouchableOpacity>
//       </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default Login;

// const styles = StyleSheet.create({
//   // container: {

//   //   backgroundColor: AppColors.shineblue,
//   // },
//   logoContainer: {
//     flex: 1,
   
//     marginTop: 60,
//     paddingHorizontal:35
    
//   },
//   logo: {
//     height: 100,
//     width: 74,
//     alignSelf:"center",resizeMode:"contain"
//   },
//   welcomeContainer: {
//     marginTop: 15,
//     alignItems: 'center',
//   },
//   welcomeText: {
//     color: AppColors.FullWhite,
//     fontSize: 24,
//     fontFamily:AppFonts.RubikSemiBold
//   },
//   brandText: {
//     color: AppColors.white,
//     fontSize: 24,
//    fontFamily:AppFonts.RubikBold,
  
//   },
//   subtitle: {
//     color: AppColors.white,
//     justifyContent: 'center',
//     fontFamily:AppFonts.RubikMedium

//   },
//   formContainer: {
//     height: '59%',
//     width: '90%',
//     backgroundColor: AppColors.white,
//     borderRadius: 10,
//     padding: 10,
//     margin: 10,
//     alignSelf: 'center',
//   },

//   FacebookContainer: {
//     //  marginVertical: 15,
//     marginTop: 5,
//     width: '100%',
//     // backgroundColor: AppColors.sign_in_with_facebook,
//     backgroundColor:AppColors.white,
//     borderRadius: 20,

    
//     height: 35,
//     paddingHorizontal: 10,
//     fontSize: 12,
//     fontWeight: '400',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 5,
//   },
//   AuthButtonText: {
//     fontFamily:AppFonts.MontserratMedium,
//     fontSize: 12,
//     color: AppColors.white,
//   },
//   icon: {
//     height: 15,
//     width: 15,
//     marginLeft: 20,
//   },

//   GoogleContainer: {
//     marginVertical: 10,
//     width: '100%',
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
    
//     height: 35,
//     paddingHorizontal: 10,
//     fontSize: 12,
//     fontWeight: '400',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 5,
//   },

//   GooglButtonText: {
//     fontFamily:AppFonts.MontserratMedium,
//     fontSize: 12,
//     color: AppColors.Iebony,
//   },
//   GoogleIcon: {
//     height: 15,
//     width: 15,
//   },
//   AppleContainer: {
//     //  marginVertical: 15,
//     width: '100%',
//     backgroundColor: AppColors.sign_in_with_Apple,
//     borderRadius: 20,
   
//     height: 35,
//     paddingHorizontal: 10,
//     fontSize: 12,
//     fontFamily:AppFonts.RubikRegular,

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 5,
//   },
//   AppleIcon: {
//     width: 12,
//     height: 15,
//   },
//   label: {
//     color: AppColors.white,
//     fontFamily: AppFonts.RubikRegular,
//     fontSize: 10,
//     marginBottom: 5,
//     marginTop: 20,
//   },
//   inputField: {
//     backgroundColor: AppColors.white,

//     // marginVertical: 15,
//     width: '100%',
//     //  backgroundColor: AppColors.blue,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: AppColors.grey,
//     height: 35,
//     paddingHorizontal: 10,
//     fontSize: 12,
//     paddingVertical: 0, // Adjusted padding
//     justifyContent: 'center', // Centers text vertically
//   },
//   input: {
//     paddingHorizontal: 10,
//     paddingVertical: 0, // Adjusted padding
//     fontSize: 12,
//     lineHeight: 12, // Set line height equal to font size
//     fontFamily: AppFonts.MontserratRegular,
//     color:AppColors.black
//   },
//   passwordContainer: {
//     position: 'relative',

//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   passwordInput: {
//     width: '90%',
//     color:"red",
//     color:AppColors.black,

//     paddingHorizontal: 10,
//     paddingVertical: 0, // Adjusted padding
//     fontSize: 12,
//     lineHeight: 12, // Set line height equal to font size
//     fontFamily: AppFonts.MontserratRegular,
//   },
//   eyeIconContainer: {
//     position: 'absolute',
//     right: 15,
//   },
//   eyeIcon: {
//     width: 24,
//     height: 16,
//     resizeMode: 'contain',
//   },
//   forgotPasswordContainer: {
//     alignSelf: 'flex-end',
//     margin: 5,
//   },
//   forgotPasswordText: {
//     color: AppColors.white,
//    fontFamily:AppFonts.RubikRegular,
//     fontSize: 10,
//   },
//   loginButton: {
  
//     alignSelf: 'center',
//     marginTop:10
  
//   },
//   loginButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 35,
//     borderRadius: 20,
//     backgroundColor: AppColors.lightblue,
//   },
//   loginButtonText: {
//     color: AppColors.white,
//     fontSize: 12,
//     fontFamily: AppFonts.MontserratSemiBold,
//     paddingHorizontal: 70,
//   },
//   continueWithContainer: {
//     alignItems: 'center',
//     marginTop: 5,
//   },
//   continueWithText: {
//     color: AppColors.white,
//     fontWeight: AppFonts.RubikRegular,
//     fontSize: 10,
//   },
//   SignUpContainer: {
//     marginTop: 10,
//     alignItems: 'center',
//     marginBottom:10
//   },

//   signupText: {
//     color: AppColors.white,
//     fontFamily: AppFonts.MontserratMedium,
//     fontSize: 12,
//   },
//   signup: {
//     color: AppColors.faintblue,
//     fontFamily: AppFonts.MontserratMedium,
//     fontSize: 12,
//   },
// });
import {
  Image,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import AppColors from '../../../Constant/AppColors';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';

const Login = ({navigation}) => {
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: AppColors.shineblue}}>
      {/* <View style={styles.container}> */}
      <ScrollView>
      <View style={styles.logoContainer}>
        <Image source={AppImage.Logo} style={styles.logo} />
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            Welcome to <Text style={styles.brandText}>autostrad</Text>
          </Text>
          <Text style={styles.subtitle}>continue with your credentials</Text>
        </View>
        {/* </View> */}
 
        <Text style={styles.label}>Email ID</Text>
        <View style={styles.inputField}>
          <TextInput
            style={styles.input}
            placeholder=" Enter Email"
            placeholderTextColor={AppColors.Tab}
          />
        </View>
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputField}>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor={AppColors.Tab}
              onChangeText={setPassword}
              value={password}
              secureTextEntry={!isPasswordVisible}
            />
            <TouchableOpacity
              onPress={togglePasswordVisibility}
              style={styles.eyeIconContainer}>
              <Image
                style={styles.eyeIcon}
                source={isPasswordVisible ? AppImage.eyeon : AppImage.eyeoff}
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
        onPress={() => navigation.navigate("ResetPassword")}
         style={styles.forgotPasswordContainer}>
          <Text style={styles.forgotPasswordText}>Forget Password</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('MyDrawer')}>
          <View style={styles.loginButtonContent}>
            <Text style={styles.loginButtonText}>Log in</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.continueWithContainer}>
          <Text style={styles.continueWithText}>or</Text>
        </View>

        {/* <View style={styles.FacebookContainer}>
          <View>
            <Image source={AppImage.Facebook} style={styles.icon} />
          </View> */}

          {/* <View style={{marginLeft: 17}}>
            <Text style={[styles.AuthButtonText,{color:"#1F366C"}]}>Sign in with Facebook</Text>
          </View>
        </View>
        <View style={styles.GoogleContainer}>
          <View>
            <Image source={AppImage.Google} style={styles.GoogleIcon} />
          </View>
          <View style={{marginLeft: 17}}>
            <Text style={styles.GooglButtonText}>Sign in with Google</Text>
          </View>
        </View>
        <View style={styles.AppleContainer}>
          <View>
            <Image source={AppImage.Apple} style={styles.AppleIcon} />
          </View>
          <View style={{marginLeft: 17}}>
            <Text style={styles.AuthButtonText}>Sign in with Apple</Text>
          </View> */}
        {/* </View> */}

        <TouchableOpacity
          style={styles.SignUpContainer}
          onPress={() => navigation.navigate('Register')}>
          <Text style={styles.signupText}>
          Don’t have an account?  <Text style={styles.signup}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  // container: {

  //   backgroundColor: AppColors.shineblue,
  // },
  logoContainer: {
    flex: 1,
   
    marginTop: 60,
    paddingHorizontal:35
    
  },
  logo: {
    height: 100,
    width: 74,
    alignSelf:"center",resizeMode:"contain"
  },
  welcomeContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  welcomeText: {
    color: AppColors.FullWhite,
    fontSize: 24,
    fontFamily:AppFonts.RubikSemiBold
  },
  brandText: {
    color: AppColors.white,
    fontSize: 24,
   fontFamily:AppFonts.RubikBold,
  
  },
  subtitle: {
    color: AppColors.white,
    justifyContent: 'center',
    fontFamily:AppFonts.RubikMedium

  },
  formContainer: {
    height: '59%',
    width: '90%',
    backgroundColor: AppColors.white,
    borderRadius: 10,
    padding: 10,
    margin: 10,
    alignSelf: 'center',
  },

  FacebookContainer: {
    //  marginVertical: 15,
    marginTop: 5,
    width: '100%',
    // backgroundColor: AppColors.sign_in_with_facebook,
    backgroundColor:AppColors.white,
    borderRadius: 20,

    
    height: 35,
    paddingHorizontal: 10,
    fontSize: 12,
    fontWeight: '400',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  AuthButtonText: {
    fontFamily:AppFonts.MontserratMedium,
    fontSize: 12,
    color: AppColors.white,
  },
  icon: {
    height: 15,
    width: 15,
    marginLeft: 20,
  },

  GoogleContainer: {
    marginVertical: 10,
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
    
    height: 35,
    paddingHorizontal: 10,
    fontSize: 12,
    fontWeight: '400',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },

  GooglButtonText: {
    fontFamily:AppFonts.MontserratMedium,
    fontSize: 12,
    color: AppColors.Iebony,
  },
  GoogleIcon: {
    height: 15,
    width: 15,
  },
  AppleContainer: {
    //  marginVertical: 15,
    width: '100%',
    backgroundColor: AppColors.sign_in_with_Apple,
    borderRadius: 20,
   
    height: 35,
    paddingHorizontal: 10,
    fontSize: 12,
    fontFamily:AppFonts.RubikRegular,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  AppleIcon: {
    width: 12,
    height: 15,
  },
  label: {
    color: AppColors.white,
    fontFamily: AppFonts.RubikRegular,
    fontSize: 10,
    marginBottom: 5,
    marginTop: 20,
  },
  inputField: {
    backgroundColor: AppColors.white,

    // marginVertical: 15,
    width: '100%',
    //  backgroundColor: AppColors.blue,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.grey,
    height: 35,
    paddingHorizontal: 10,
    fontSize: 12,
    paddingVertical: 0, // Adjusted padding
    justifyContent: 'center', // Centers text vertically
  },
  input: {
    paddingHorizontal: 10,
    paddingVertical: 0, // Adjusted padding
    fontSize: 12,
    lineHeight: 12, // Set line height equal to font size
    fontFamily: AppFonts.MontserratRegular,
    color:AppColors.black
  },
  passwordContainer: {
    position: 'relative',

    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    width: '90%',
    color:"red",
    color:AppColors.black,

    paddingHorizontal: 10,
    paddingVertical: 0, // Adjusted padding
    fontSize: 12,
    lineHeight: 12, // Set line height equal to font size
    fontFamily: AppFonts.MontserratRegular,
  },
  eyeIconContainer: {
    position: 'absolute',
    right: 15,
  },
  eyeIcon: {
    width: 24,
    height: 16,
    resizeMode: 'contain',
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    margin: 5,
  },
  forgotPasswordText: {
    color: AppColors.white,
   fontFamily:AppFonts.RubikRegular,
    fontSize: 10,
  },
  loginButton: {
  
    alignSelf: 'center',
    marginTop:10
  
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
    fontFamily: AppFonts.MontserratSemiBold,
    paddingHorizontal: 70,
  },
  continueWithContainer: {
    alignItems: 'center',
    marginTop: 5,
  },
  continueWithText: {
    color: AppColors.white,
    fontWeight: AppFonts.RubikRegular,
    fontSize: 10,
  },
  SignUpContainer: {
    marginTop: 10,
    alignItems: 'center',
    marginBottom:10
  },

  signupText: {
    color: AppColors.white,
    fontFamily: AppFonts.MontserratMedium,
    fontSize: 12,
  },
  signup: {
    color: AppColors.faintblue,
    fontFamily: AppFonts.MontserratMedium,
    fontSize: 12,
  },
});
