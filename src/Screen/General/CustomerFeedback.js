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
import AppColors from '../../Constant/AppColors';
import CountryPicker from 'react-native-country-picker-modal';
import AppFonts from '../../Constant/AppFonts';
import AppImage from '../../Constant/AppImage';
import BottomTab from '../../Components/BottomTab';
import DropdownComponent from '../MyAccount/Billing/Dropdownexample'; 
import Radiobutton from './Radiobuttontwo';

const CustomerFeedback = ({navigation}) => {
  const [countryCode, setCountryCode] = useState('IN');
  const [countryPhoneNum, setCountryPhoneNum] = useState('IN');
  const [phoneNum, setPhoneNum] = useState(null);
  const [countryphonenumIsVisible, setCountryPhoneNumIsVisible] =
    useState(false);
  const [feedbackSourceItems] = useState([
    {label: 'Newspaper', value: '1'},
    {label: 'Magazine', value: '2'},
    {label: 'Internet', value: '3'},
    {label: 'Social Media', value: '4'},
    {label: 'Friends & Colleagues', value: '5'},
  ]);
  const [feedbackServiceItems] = useState([
    {label: 'Daily Rentals', value: '1'},
    {label: 'Monthly Subscription', value: '2'},
    {label: 'Long Term Leasing', value: '3'},
    {label: 'Bus Transportation', value: '4'},
  ]);
  const [Location] = useState([
    { label: 'Dubai', value: '1' },
    { label: 'Abu Dhabi', value: '2' },
    { label: 'Sharjah', value: '3' },
    { label: 'Al Ain', value: '4' },
    { label: 'Al Ruwais', value: '5' },
    { label: 'Fujairah', value: '6' },
    { label: 'Ras Al Khaimah', value: '7' },
  ]);
  const [DropDownRatingItems] = useState([
    { label: 'Better', value: '1' },
    { label: 'Same', value: '2' },
    { label: 'Worse', value: '3' },
    { label: "Don't Know", value: '4' },
  ]);
  
  const [DropDownRentAgainItems] = useState([
    { label: 'Very Likely', value: '1' },
    { label: 'Likely', value: '2' },
    { label: 'Some What Likely', value: '3' },
    { label: 'Not Likely', value: '4' },
  ]);
  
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
              <Text style={styles.headingText}>Cutomer Feek</Text>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
               
                How did you know about Autostrad Rent a Car?
              </Text>
              <DropdownComponent
                data={feedbackSourceItems.map(item => item.label)} // Extract labels for display
                placeholder="Select"
                onSelect={selectedItem => console.log(selectedItem)} // Handle selection
              />

             
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Please choose the category of the service
              </Text>
              <DropdownComponent
                data={feedbackServiceItems.map(item => item.label)} // Extract labels for display
                placeholder="Select"
                onSelect={selectedItem => console.log(selectedItem)} // Handle selection
              />
            </View>
            {/* First Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Please tell us the location of your rental
              </Text>
              <DropdownComponent
                data={Location.map(item => item.label)} // Extract labels for display
                placeholder="Select"
                onSelect={selectedItem => console.log(selectedItem)} // Handle selection
              />
            </View>

            <Radiobutton />

            {/* Emirates */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                How would you rate Autostrad Rent A Car compared to other car
                rental companies?
              </Text>
              <DropdownComponent
                data={DropDownRatingItems.map(item => item.label)} // Extract labels for display
                placeholder="Select"
                onSelect={selectedItem => console.log(selectedItem)} // Handle selection
              />
            </View>

            {/* Emirates */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                How likely you would rent again from Autostrad Rent A Car?
              </Text>
              <DropdownComponent
                data={DropDownRentAgainItems.map(item => item.label)} // Extract labels for display
                placeholder="Select"
                onSelect={selectedItem => console.log(selectedItem)} // Handle selection
              />
            </View>

            {/* Emirates */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Any suggestion on how could we improve your experience next
                time?
              </Text>
              <TextInput
                style={[styles.input, {height: 87}]}
                placeholder="Enter suggestion .."
                placeholderTextColor={AppColors.gray}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {marginTop: 5}]}>First Name*</Text>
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

export default CustomerFeedback;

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
    marginTop: 10,
    alignSelf: 'center',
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
