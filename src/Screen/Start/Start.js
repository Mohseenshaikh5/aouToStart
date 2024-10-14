
// import React from 'react';
// import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import AppColors from '../../Constant/AppColors';
// import AppImage from '../../Constant/AppImage';
// import AppFonts from '../../Constant/AppFonts';

// const Ready = ({ navigation }) => {
//   return (
//     <View style={styles.container}>
//       <View style={styles.topSection}>
//         <Image
//           source={AppImage.autostradlogo}
//           style={styles.logo}
//         />
//         <Image
//           source={AppImage.Start}
//           style={styles.startImage}
//         />
//       </View>
//       <View style={styles.bottomSection}>
//         <View style={styles.textContainer}>
//           <Text style={styles.title}>Get Started Now</Text>
//           <Text style={styles.description}>
//             Sign up now and unlock exclusive deals and
//              discounts. Join our loyalty program for extra perks and rewards.
//           </Text>
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity style={styles.signUpButton}   onPress={() => navigation.navigate('Register')}>
//               <View style={styles.signUpButtonContent}>
//                 <Text style={styles.signUpButtonText}>Sign Up</Text>
//               </View>     
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
//               <View style={styles.loginButtonContent}>
//                 <Text style={styles.loginButtonText}>Log In</Text>
//               </View>
//             </TouchableOpacity>
//             <TouchableOpacity style={{flexDirection:'row',margin:5,marginLeft:15}} onPress={() => navigation.navigate('MyDrawer')}>
//               <Text style={styles.skip}>Skip</Text>
             
             
//               <Image
//               source={AppImage.skip}
//               style={styles.skipImage} 
//               />
              
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor:AppColors.white
//   },
//   topSection: {
//     // backgroundColor: AppColors.white,
//     width: '100%',
//     height: '65%',
//     alignItems: 'center',
//     justifyContent:'center'
//   },
//   logo: {
//     // width: '80%',
//     // resizeMode: 'center',
//     width:200,
//     height:37,
//     resizeMode:'center',
//     marginBottom:170
//   },
//   startImage: {
//     width: 320,
//     height: 183,
//     resizeMode: 'contain',
    
//   },
//   bottomSection: {
//     backgroundColor: AppColors.shineblue,
//     width: '100%',
//     height: '35%',
//     justifyContent: 'center',
    
//   },
//   textContainer: {
//     width: '100%',
//     height: '70%',
//     paddingHorizontal: 10,
//     margin:10
//   },
//   title: {
//     color: AppColors.white,
//     fontSize: 24,
//     fontFamily:AppFonts.RubikSemiBold
    
//   },
//   description: {
//     color: AppColors.white,
//     marginTop: 8,
//   fontFamily:AppFonts.RubikMedium,
//     fontSize: 14,
//     lineHeight: 22, 
   
    
  
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     position:'absolute',
//     bottom:10,
//     marginLeft:10,
    
   
//    width:"100%",
//    justifyContent:"space-between"

//     // justifyContent:'center'
//   },
//   signUpButton: {
//       flex: 1,
//     marginRight: 5,
//   },
//   loginButton: {
//      flex: 1,
//     marginLeft: 5,
   
//   },
//   signUpButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     paddingHorizontal: 30,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: AppColors.white,
    

    
//   },
//   loginButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     paddingHorizontal: 30,
//     borderRadius: 20,
//     backgroundColor: AppColors.lightblue,
   
//   },
//   signUpButtonText: {
//     color: AppColors.white,
//     fontSize: 12,
//     fontWeight:'600'
//   },
//   loginButtonText: {
//     color: AppColors.white,
//     fontSize: 12,
//      fontWeight:'600'
//   },
//   skip:{
//     color:AppColors.white,
//    fontSize:12,
//    fontWeight:'600'
//   },
//   skipImage:{
//     // height:4,
//     // width:8
//     top:5,
//     marginHorizontal:10

//   }
// });

// export default Ready;
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppColors from '../../Constant/AppColors';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';

const Ready = ({ navigation }) => {

  // Function to set value in AsyncStorage
  const storeData = async (key, isuserdata) => {
    try {
      await AsyncStorage.setItem(key, isuserdata);
      console.log(`${key} set to ${isuserdata}`);
    } catch (e) {
      console.error('Failed to save data', e);
    }
  };

  // Handle Sign Up
  const handleSignUp = async () => {
    await storeData('isLogin', 'true');
    // await storeData('isSkip', 'false');
    navigation.navigate('Register');
  };

  // Handle Login
  const handleLogin = async () => {
    await storeData('isLogin', 'true');
    // await storeData('isSkip', 'false');
    navigation.navigate('Login');
  };

  // Handle Skip
  const handleSkip = async () => {
    await storeData('isLogin', 'false');
    navigation.navigate('MyDrawer');
  };

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Image
          source={AppImage.autostradlogo}
          style={styles.logo}
          resizeMode='contain'
        />
        <Image
          source={AppImage.Start}
          style={styles.startImage}
        />
      </View>
      <View style={styles.bottomSection}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Get Started Now</Text>
          <Text style={styles.description}>
            Sign up now and unlock exclusive deals and
            discounts. Join our loyalty program for extra perks and rewards.
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
              <View style={styles.signUpButtonContent}>
                <Text style={styles.signUpButtonText}>Sign Up</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Log In</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{ flexDirection: 'row', margin: 5, marginLeft: 15 }} onPress={handleSkip}>
              <Text style={styles.skip}>Skip</Text>
              <Image
                source={AppImage.skip}
                style={styles.skipImage}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  topSection: {
    width: '100%',
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 200,
    height: 37,
    resizeMode: "contain",
    marginBottom: 170,
  },
  startImage: {
    width: 320,
    height: 183,
    resizeMode: 'contain',
  },
  bottomSection: {
    backgroundColor: AppColors.shineblue,
    width: '100%',
    height: '35%',
    justifyContent: 'center',
  },
  textContainer: {
    width: '100%',
    height: '70%',
    paddingHorizontal: 10,
    margin: 10,
  },
  title: {
    color: AppColors.white,
    fontSize: 24,
    fontFamily: AppFonts.RubikSemiBold,
  },
  description: {
    color: AppColors.white,
    marginTop: 8,
    fontFamily: AppFonts.RubikMedium,
    fontSize: 14,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    marginLeft: 10,
    width: '100%',
    justifyContent: 'space-between',
  },
  signUpButton: {
    flex: 1,
    marginRight: 5,
  },
  loginButton: {
    flex: 1,
    marginLeft: 5,
  },
  signUpButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    paddingHorizontal: 30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppColors.white,
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    paddingHorizontal: 30,
    borderRadius: 20,
    backgroundColor: AppColors.lightblue,
  },
  signUpButtonText: {
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  loginButtonText: {
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  skip: {
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  skipImage: {
    top: 5,
    marginHorizontal: 10,
  },
});

export default Ready;
