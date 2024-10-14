import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Modal,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import CustomeHeaderBack from '../../Components/CustomeHeaderBack';
import AppColors from '../../Constant/AppColors';
import CountryPicker from 'react-native-country-picker-modal';
import AppFonts from '../../Constant/AppFonts';
import AppImage from '../../Constant/AppImage';
import BottomTab from '../../Components/BottomTab';
import DatePicker from 'react-native-date-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const QuotationRequest = ({navigation}) => {
  const [countryCode, setCountryCode] = useState('IN');
  const [countryPhoneNum, setCountryPhoneNum] = useState('IN');
  const [phoneNum, setPhoneNum] = useState(null);
  const [countryphonenumIsVisible, setCountryPhoneNumIsVisible] =
    useState(false);
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
/////////////
//  const [modalVisible, setModalVisible] = useState(false); // For modal visibility
// const [modalMessage, setModalMessage] = useState(''); // For modal message//////////
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const formatDate = date => {
    const options = {day: '2-digit', month: 'long', year: 'numeric'};
    return date
      .toLocaleDateString('en-GB', options)
      .replace(',', '')
      .replace(/ /g, '-');
  };

// useEffect(()=>{
//   getUserData()
// },[])
//   const getUserData = async () => {
//     try {
//        const UserData = await AsyncStorage.getItem('isLogin');
//  console.log('abbb=====',UserData)
// //  if (UserData){
// //   Alert.alert('loggedin')
// //  }
// //  else{
// //   Alert.alert('not loggedin')
// //  }
// //     }
// //   catch{

// //   }
// if (UserData) {
//   // setModalMessage('You are logged in.');
//   setModalVisible(true); // Open modal instead of alert
// } else {
//   // setModalMessage('You are not logged in.');
//   setModalVisible(false); // Open modal instead of alert
// }
// } catch (error) {
// console.log(error);
// }
//    }



  return (
    <View style={styles.container}>
      {/* <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
          <TouchableOpacity
           onPress={() => setModalVisible(false)}
           style={{alignSelf:'flex-end'}}>
          <Image
        source={AppImage.cross} 
        style={styles.modalImage}
      />
</TouchableOpacity>
  
      <Text style={styles.modalText}>Hold Up! You're Not Logged In Yet</Text>

      
      <Image
        source={AppImage.auth} 
        style={styles.authImage}
      />
            
            
            <View style={{flexDirection:'row',marginTop:15}}>
           
            <TouchableOpacity  style={styles.signUpButton}
             onPress={() => navigation.navigate('Register')}
            
            
             >
              <View style={styles.signUpButtonContent}>
                <Text style={styles.signUpButtonText}>Sign Up</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}
            
             >
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Log In</Text>
              </View>
            </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal> */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>

      <View style={styles.heading}>
        <Text style={styles.headingText}>You’re Almost Done</Text>
      </View>
      <View
        style={{
          backgroundColor: 'white',
          margin: 20,

          borderRadius: 12,
          paddingBottom:10
        }}>
        <View
          style={{
            backgroundColor: '#1B3D6B',
            height: 30,
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: 'white',
              fontFamily: AppFonts.MontserratSemiBold,
              fontSize: 12,
            }}>
            Payment Gateway
          </Text>
        </View>
        {/* First Name */}
        <View style={[styles.inputGroup, {marginTop: 10}]}>
          <Text style={styles.label}>Card Holder’s Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Card Holder’s Name"
            placeholderTextColor={AppColors.gray}
          />
        </View>

        {/* Last Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Card Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Card Number"
            placeholderTextColor={AppColors.gray}
          />
        </View>

        {/* Phone No */}
        {/* <View style={styles.inputGroup}>
          <Text style={styles.label}>Expiration Date</Text>

          <View style={styles.phoneInputContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: 33,
                paddingHorizontal: 15,
                backgroundColor: AppColors.white,
                borderRadius: 20,
                borderColor: '#1B3D6B',
                borderWidth: 1,
              }}>
              <CountryPicker
                {...{
                  countryCode,
                  withFlag: true,
                  withCountryNameButton: false,
                  withAlphaFilter: true,
                  withCallingCode: true,
                  withEmoji: true,
                  onSelect: country => {
                    setCountryPhoneNumIsVisible(false);
                    setCountryPhoneNum(country.cca2);
                    setPhoneNum(country.callingCode);
                  },
                }}
                onClose={() => {
                  setCountryPhoneNumIsVisible(false);
                }}
                visible={countryphonenumIsVisible}
              />
              <Text
                style={styles.countryCode}
                onPress={() => {
                  setCountryPhoneNumIsVisible(true);
                }}>
                +{phoneNum ?? '91'}
              </Text>
            </View>
            <TextInput
              style={[styles.input, styles.phoneInput]}
              placeholder="Enter your Phone No"
              placeholderTextColor={AppColors.gray}
            />
          </View>
        </View> */}
         <View style={styles.inputGroup}>
         <Text style={styles.label}>Expiration Date</Text>
        <View
          style={{
            width: '100%',
            backgroundColor: AppColors.white,
            borderRadius: 20,
            height: 35,
            padding: 8,
            paddingLeft: 15,
            backgroundColor: AppColors.white,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: AppColors.blue,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal:20,
          
          }}>
          <TouchableOpacity
            onPress={() => setOpen(true)}
            style={styles.datePicker}>
            <Text>{formatDate(date)}</Text>
          </TouchableOpacity>
          <DatePicker
            modal
            open={open}
            date={date}
            onConfirm={date => {
              setOpen(false);
              setDate(date);
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
          <Image
            source={AppImage.upcarret}
            style={{width: 8, height: 4, resizeMode: 'contain', marginLeft: 15}}
          />
        </View>
        </View>
        {/* Email ID */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Card CVV</Text>
          <TextInput
            style={styles.input}
            placeholder="CVV"
            placeholderTextColor={AppColors.gray}
          />
        </View>

        {/* Emirates */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Security Code</Text>
          <TextInput
            style={styles.input}
            placeholder="Security Code"
            placeholderTextColor={AppColors.gray}
          />
        </View>

        {/* Submit Button */}
      </View>
      <TouchableOpacity
        style={styles.submitButton}
        onPress={() => navigation.navigate('BookingSuccesful')}>
        <View style={styles.submitButtonContent}>
          <Text style={styles.submitButtonText}>Proceed Payment</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.submitButtontwo}
        onPress={() => navigation.navigate('Error')}>
        <View style={styles.submitButtonContenttwo}>
          <Text style={styles.submitButtonText}>Cancel Payment</Text>
        </View>
      </TouchableOpacity>
      <BottomTab  />
    </View>
  );
};

export default QuotationRequest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  outerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,

    marginBottom: 80,
  },
  innerContainer: {
    width: '90%',
    // backgroundColor: "#1F366C",
    borderRadius: 20,
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    marginBottom: 20,
  },
  headingText: {
    fontSize: 16,
    fontFamily: AppFonts.RubikSemiBold,
    color: '#1F366C',
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 5,
    width: '100%',
    paddingHorizontal: 20,
  },
  label: {
    color: AppColors.blue,
    fontFamily: AppFonts.RubikMedium,
    fontSize: 10,
    marginBottom: 5,
  },
  input: {
    paddingHorizontal: 15,
    backgroundColor: AppColors.white,
    borderRadius: 20,
    fontFamily: AppFonts.RubikRegular,
    borderColor: '#1B3D6B',
    borderWidth: 1,
    paddingVertical: 2,
    fontSize: 12,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    borderRadius: 20,
  },
  phoneInput: {
    flex: 1,
    marginLeft: 10,
  },
  countryCode: {
    fontSize: 14,
    fontFamily: AppFonts.RubikRegular,
  },
  submitButton: {
    width: '60%',
    height: 30,
    alignSelf: 'center',
  },
  submitButtontwo: {
    width: '60%',
    height: 30,
    alignSelf: 'center',
  },
  submitButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: '#59C381',
  },
  submitButtonContenttwo: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: '#FF0101',
    marginTop: 10,
  },
  submitButtonText: {
    color: AppColors.white,
    fontSize: 12,
    fontFamily: AppFonts.RubikSemiBold,
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between', // Evenly distribute space between elements
    height: 56, // Height of the header
  },
  icon: {
    width: 17,
    height: 15,
    resizeMode: 'contain',
  },
  iconm: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  headerText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikRegular,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.white,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  ////////////////////////
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
//   },
//   modalContent: {
//     width: '80%',
//     backgroundColor: 'white',
//     padding: 20,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   modalText: {
//     fontSize: 16,
//     fontFamily: AppFonts.RubikSemiBold,
//     color:'#1F366C',
//     fontWeight:'600',
//     marginBottom: 15,
//     textAlign: 'center',
//   },
//   modalButton: {
//     backgroundColor: AppColors.blue,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//   },
//   modalButtonText: {
//     color: 'white',
//     fontSize: 14,
//     fontFamily: AppFonts.RubikSemiBold,
//   },
//   modalImage:{
//     height:22,
//     width:20,
// resizeMode:'contain'
//   },
//   authImage:{
//     height:184,
//     width:300,
// resizeMode:'contain'
//   },
//   ///////////
//   buttonContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     position: 'absolute',
//     bottom: 10,
//     marginLeft: 10,
//     width: '100%',
//     justifyContent: 'space-between',
//   },
//   signUpButton: {
//     flex: 1,
//     marginRight: 5,
//   },
//   loginButton: {
//     flex: 1,
//     marginLeft: 5,
//   },
//   signUpButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     paddingHorizontal: 30,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: AppColors.shineblue,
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
//     color: AppColors.blue,
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   loginButtonText: {
//     color: AppColors.white,
//     fontSize: 12,
//     fontWeight: '600',
//   },
});
