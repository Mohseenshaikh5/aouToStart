import {
    StyleSheet,
    Text,
    TextInput,
    View,
    TouchableOpacity,
    ScrollView,
    Image,
  } from 'react-native';
  import React, {useState} from 'react';
  import AppColors from '../Constant/AppColors';
  import CountryPicker from 'react-native-country-picker-modal';
  import AppFonts from '../Constant/AppFonts';
  import AppImage from '../Constant/AppImage';
  import BottomTab from '../Components/BottomTab';
  const QuotationRequest = ({navigation}) => {
    const [countryCode, setCountryCode] = useState('IN');
    const [countryPhoneNum, setCountryPhoneNum] = useState('IN');
    const [phoneNum, setPhoneNum] = useState(null);
    const [countryphonenumIsVisible, setCountryPhoneNumIsVisible] =
      useState(false);
  
    return (
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={AppImage.back} style={styles.icon} />
          </TouchableOpacity>
  
          <Image source={AppImage.autostradlogo} style={styles.iconn} />
          <Image source={AppImage.homemessage} style={styles.iconm} />
        </View>
        <ScrollView>
          <View style={styles.outerContainer}>
            <View style={styles.heading}>
              <Text style={styles.headingText}>Lost And Found</Text>
            </View>
  
            <Text
              style={{
                fontSize: 14,
                fontFamily: AppFonts.MontserratMedium,
                color: '#212529',
                marginHorizontal: 20,
              }}>
              Important: Responsibility for Your Belongings
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: '#212529',
                fontFamily: AppFonts.MontserratRegular,
                marginHorizontal: 20,
              }}>
              While renting from Autostrad Rent a Car, it is important to know
              that you are responsible for your belongings. However, we recognize
              that there would still be times that you or your family may
              accidentally lose your belongings in one of our rentals. In such
              cases, you can be rest assured, that our team will do their best in
              assisting you with their recovery!
            </Text>
  
            <View style={styles.innerContainer}>
              <View style={styles.heading}>
                <Text style={styles.headingText}>
                  Get started by filling this form:
                </Text>
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>  Emirates*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Emirates"
                  placeholderTextColor={AppColors.gray}
                />
                
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Brief Description of the Lost or Forgotten Item *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Brief Description of the Lost or Forgotten Item"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
              {/* First Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>First Name*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your First Name"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
  
              {/* Last Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Last Name*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your Last Name"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
  
              {/* Phone No */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone No*</Text>
  
                <View style={styles.phoneInputContainer}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      height: 40,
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
              </View>
  
              {/* Email ID */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email ID</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your EmailID"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
  
              {/* Emirates */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Rental Agreement Number/Vehicle Plate Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Rental Agreement Number/Vehicle .."
                  placeholderTextColor={AppColors.gray}
                />
              </View>
  
         
              {/* Submit Button */}
              <TouchableOpacity style={styles.submitButton}>
                <View style={styles.submitButtonContent}>
                  <Text style={styles.submitButtonText}>Submit</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
        <BottomTab isSelectedTitle={'Home'} />
      </View>
    );
  };
  
  export default QuotationRequest;
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    outerContainer: {
      paddingBottom: 80,
  
      marginBottom: 80,
    },
    innerContainer: {
      width: '99%',
      // backgroundColor: "#1F366C",
      borderRadius: 20,
      alignItems: 'center',
      padding: 20,
      alignSelf: 'center',
    },
    heading: {
      marginBottom: 10,
    },
    headingText: {
      fontSize: 16,
      fontFamily: AppFonts.RubikSemiBold,
      color: '#1F366C',
      alignSelf: 'center',
    },
    inputGroup: {
      marginBottom: 5,
      width: '100%',
    },
    label: {
      color: AppColors.blue,
      fontFamily: AppFonts.RubikMedium,
      fontSize: 10,
      marginBottom: 5,
    },
    input: {
      height: 40,
      paddingHorizontal: 15,
      backgroundColor: AppColors.white,
      borderRadius: 20,
      fontFamily: AppFonts.RubikRegular,
      borderColor: '#1B3D6B',
      borderWidth: 1,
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
      marginTop:10
    },
    submitButtonContent: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 35,
      borderRadius: 20,
      backgroundColor: AppColors.lightblue,
    },
    submitButtonText: {
      color: AppColors.white,
      fontSize: 14,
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
  });
  