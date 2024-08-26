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
import CustomeHeaderBack from '../../Components/CustomeHeaderBack';
import AppColors from '../../Constant/AppColors';
import CountryPicker from 'react-native-country-picker-modal';
import AppFonts from '../../Constant/AppFonts';
import AppImage from '../../Constant/AppImage';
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
          <View style={styles.innerContainer}>
            <View style={styles.heading}>
              <Text style={styles.headingText}>Quotation Request</Text>
            </View>

            {/* First Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>First Name*</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your text here"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            {/* Last Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Last Name*</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your text here"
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
                  placeholder="Enter your text here"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>

            {/* Email ID */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email ID</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your text here"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            {/* Emirates */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Emirates*</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your text here"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            {/* Enquiry Type */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Enquiry Type*</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your text here"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            {/* Duration */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Duration*</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your text here"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            {/* Additional Comments */}
            <View style={[styles.inputGroup,]}>
              <Text style={styles.label}>Additional Comments*</Text>
              <TextInput
                style={[styles.input,{height:97}]}
                placeholder="Enter your text here"
                placeholderTextColor={AppColors.gray}
                textAlignVertical="top"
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
    </View>
  );
};

export default QuotationRequest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  outerContainer: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  innerContainer: {
    width: '90%',
    backgroundColor: AppColors.Blue,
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
    color: AppColors.white,
  },
  inputGroup: {
    marginBottom: 5,
    width: '100%',
  },
  label: {
    color: AppColors.white,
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
  },
  submitButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 35,
    borderRadius: 20,
    backgroundColor: AppColors.golden,
  },
  submitButtonText: {
    color: AppColors.Loginblack,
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
