import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack';
import AppColors from '../../../Constant/AppColors';
import CountryPicker, {Flag} from 'react-native-country-picker-modal';
import DatePicker from 'react-native-date-picker';
import AppImage from '../../../Constant/AppImage';
import {Switch} from 'react-native-switch';
import BottomTab from '../../../Components/BottomTab';
import BackButton from '../../../Components/BackButton';

const EditPersonalDetails = ({navigation}) => {
  const [countryCode, setCountryCode] = useState('IN');
  const [country, setCountry] = useState(null);
  const [countryIsVisible, setCountryIsVisible] = useState(false);

  const [alternateNumber, setAlternateNumber] = useState('IN');
  const [number, setNumber] = useState(null);
  const [numberIsVisible, setNumberIsVisible] = useState(false);

  const [alternateCountryCode, setAlternateCountryCode] = useState('IN');
  const [alternateCountry, setAlternateCountry] = useState(null);
  const [alternateCountryIsVisible, setAlternateCountryIsVisible] =
    useState(false);

  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const formatDate = date => {
    const options = {day: '2-digit', month: 'long', year: 'numeric'};
    return date
      .toLocaleDateString('en-GB', options)
      .replace(',', '')
      .replace(/ /g, '-');
  };

  return (
    <View style={styles.container}>
      {/* <CustomeHeaderBack 
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
      /> */}
      <BackButton navigation={navigation} />

      <ScrollView>
        <View style={styles.outerContainer}>
          <View style={styles.innerContainer}>
            <View style={styles.heading}>
              <Text style={styles.headingtext}> Edit Personal Details</Text>
            </View>

            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  First Name*
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  backgroundColor: AppColors.white,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: AppColors.Line,
                }}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your text here"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>

            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  Last Name*
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  backgroundColor: AppColors.white,
                  borderRadius: 20,
                }}>
                <TextInput
                  style={styles.input}
                  placeholder="Last Name"
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  Phone No*
                </Text>
              </View>
              <View style={{flexDirection: 'row'}}>
                {/* <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row',borderWidth:1,borderColor:AppColors.Line }}> */}
                <View
                  style={{
                    height: 35,
                    width: 80,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    borderRadius: 20,
                  }}>
                  <CountryPicker
                    //   style={{backgroundColor:'green'}}
                    {...{
                      containerButtonStyle: {width: 30},
                      countryCode: alternateCountryCode,
                      withFlag: true,
                      withCountryNameButton: false,
                      withAlphaFilter: true,
                      withCallingCode: true,
                      withEmoji: true,
                      // onSelect:(country)=>{
                      //   setCountryIsVisible(false)
                      //   setCountryCode(country.cca2)
                      //   setCountry(country)

                      // }
                      onSelect: data => {
                        setAlternateCountryIsVisible(false);
                        setAlternateCountryCode(data.cca2);
                        setAlternateCountry(data);
                      },
                      // onSelect,
                    }}
                    onClose={() => {
                      setAlternateCountryIsVisible(false);
                    }}
                    visible={alternateCountryIsVisible}
                  />

                  <Text
                    style={{}}
                    onPress={() => {
                      setAlternateCountryIsVisible(true);
                    }}>
                    +{alternateCountry?.callingCode ?? '971'}
                  </Text>
                  {/* <View style={{width:8,height:4,backgroundColor:'red'}}></View> */}
                  <Image
                    source={AppImage.upcarret}
                    style={{width: 8, height: 4, resizeMode: 'contain'}}
                  />

                  {/* </View> */}
                </View>
                <View
                  style={{
                    width: '75%',
                    height: 35,
                    backgroundColor: AppColors.white,
                    borderRadius: 20,
                    flexDirection: 'row',
                    borderWidth: 0,
                    borderColor: AppColors.Line,
                    marginLeft: 5,
                  }}>
                  <TextInput
                    style={[styles.input]}
                    placeholder="Enter your text here"
                    placeholderTextColor={AppColors.gray}
                  />
                </View>
              </View>
            </View>
            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  Phone No*
                </Text>
              </View>
              <View style={{flexDirection: 'row'}}>
                {/* <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row',borderWidth:1,borderColor:AppColors.Line }}> */}
                <View
                  style={{
                    height: 35,
                    width: 80,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    borderRadius: 20,
                  }}>
                  <CountryPicker
                    //   style={{backgroundColor:'green'}}
                    {...{
                      containerButtonStyle: {width: 30},
                      countryCode: alternateCountryCode,
                      withFlag: true,
                      withCountryNameButton: false,
                      withAlphaFilter: true,
                      withCallingCode: true,
                      withEmoji: true,
                      // onSelect:(country)=>{
                      //   setCountryIsVisible(false)
                      //   setCountryCode(country.cca2)
                      //   setCountry(country)

                      // }
                      onSelect: data => {
                        setAlternateCountryIsVisible(false);
                        setAlternateCountryCode(data.cca2);
                        setAlternateCountry(data);
                      },
                      // onSelect,
                    }}
                    onClose={() => {
                      setAlternateCountryIsVisible(false);
                    }}
                    visible={alternateCountryIsVisible}
                  />

                  <Text
                    style={{}}
                    onPress={() => {
                      setAlternateCountryIsVisible(true);
                    }}>
                    +{alternateCountry?.callingCode ?? '971'}
                  </Text>
                  {/* <View style={{width:8,height:4,backgroundColor:'red'}}></View> */}
                  <Image
                    source={AppImage.upcarret}
                    style={{width: 8, height: 4, resizeMode: 'contain'}}
                  />

                  {/* </View> */}
                </View>
                <View
                  style={{
                    width: '75%',
                    height: 35,
                    backgroundColor: AppColors.white,
                    borderRadius: 20,
                    flexDirection: 'row',
                    borderWidth: 0,
                    borderColor: AppColors.Line,
                    marginLeft: 5,
                  }}>
                  <TextInput
                    style={[styles.input]}
                    placeholder="Enter your text here"
                    placeholderTextColor={AppColors.gray}
                  />
                </View>
              </View>
            </View>
            {/* </View> */}

            {/* <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Alternate Mobile Number</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row',borderWidth:1,borderColor:AppColors.Line }}>
              <View style={{height:35,width:80,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              <CountryPicker
        {...{
          countryCode:alternateNumber,
          withFlag:true,
          withCountryNameButton:false,
          withAlphaFilter:true,
          withCallingCode:true,
          withEmoji:true,
          onSelect:(number)=>{
            setNumberIsVisible(false)
          setAlternateNumber(number.cca2)
          setNumber(number)
          }
          // onSelect,
        }}
        onClose={()=>{setNumberIsVisible(false)}}
        visible={numberIsVisible}
      />
        
        <Text onPress={()=>{setAlternateCountryIsVisible(true)}}>+{number?.callingCode??'91'}</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View> */}
            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  Date of Birth
                </Text>
              </View>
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
                  borderColor: AppColors.Line,
                }}>
                <TouchableOpacity
                  onPress={() => setOpen(true)}
                  style={styles.datePicker}>
                  {/* <Text>{date.toDateString()}</Text> */}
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
              </View>
            </View>
            {/* <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}> */}
            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  Email ID
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  backgroundColor: AppColors.white,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: AppColors.Line,
                }}>
                <TextInput
                  style={styles.input}
                  placeholder="Email ID"
                  placeholderTextColor={AppColors.gray}
                />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  top: 15,
                  justifyContent: 'space-between',
                }}>
                <View style={{marginLeft: 5}}>
                  <Text style={styles.text}>Select Gender</Text>
                </View>
                <View style={styles.row}>
                  <Image
                    source={
                      isEnabled ? AppImage.maleinactive : AppImage.maleactive
                    }
                    style={styles.image}
                  />
                  <Switch
                    value={isEnabled}
                    onValueChange={toggleSwitch}
                    disabled={false}
                    activeText={''}
                    inActiveText={''}
                    circleSize={20}
                    switchWidthMultiplier={2}
                    circleBorderWidth={3}
                    backgroundActive={AppColors.pink}
                    backgroundInactive={AppColors.faintblue}
                    circleBorderActiveColor={AppColors.pink}
                    circleBorderInactiveColor={AppColors.faintblue}
                    circleActiveColor={AppColors.white}
                    circleInActiveColor={AppColors.white}
                  />
                  <Image
                    source={
                      isEnabled
                        ? AppImage.femaleactive
                        : AppImage.femaleinactive
                    }
                    style={styles.Image}
                  />
                </View>
              </View>
            </View>

            <View
              style={{
                marginTop: 10,
                marginLeft: 10,
                justifyContent: 'center',
                marginEnd: 10,
                width: '100%',
                paddingHorizontal: 10,
              }}>
              <View style={{margin: 5}}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontWeight: '500',
                    fontSize: 10,
                  }}>
                  Nationality*
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  backgroundColor: AppColors.faintblue,
                  borderRadius: 20,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    height: 35,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <CountryPicker
                    {...{
                      countryCode,
                      withFlag: true,
                      withCountryNameButton: false,
                      withAlphaFilter: true,
                      withCallingCode: false,
                      withEmoji: true,
                      onSelect: country => {
                        console.log('object', country);
                        setCountryIsVisible(false);
                        setCountryCode(country.cca2);
                        setCountry(country);
                      },
                      // onSelect,
                    }}
                    onClose={() => {
                      setCountryIsVisible(false);
                    }}
                    visible={countryIsVisible}
                  />
                  {/* <Text>{countryCode}</Text> */}

                  <Text
                    style={{
                      color: AppColors.FullWhite,
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                    onPress={() => {
                      setCountryIsVisible(true);
                    }}>
                    {' '}
                    {country?.cca2} - {country?.name}
                  </Text>
                </View>
              </View>
            </View>
            {/* <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditPersonalDetails')}> 
            <View style={styles.loginButtonContent}>
              <Text style={styles.loginButtonText}>Edit Profile</Text>
            </View>
          </TouchableOpacity> */}
            <View
              style={{flexDirection: 'row', top: 10, paddingHorizontal: 10}}>
              <TouchableOpacity
                style={[styles.loginButton, {paddingRight: 5}]}
                // onPress={() => navigation.navigate('Billing')}
              >
                <View style={styles.loginButtonContent}>
                  <Text
                    style={[styles.loginButtonText, {color: AppColors.black}]}>
                    Save Change
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.loginButton, {paddingLeft: 5}]}
                // onPress={() =>
                //   navigation.navigate('Billing')}
              >
                <View
                  style={[
                    styles.loginButtonContent,
                    {backgroundColor: 'white'},
                  ]}>
                  <Text
                    style={[styles.loginButtonText, {color: AppColors.Iebony}]}>
                    Cancle Edit
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
      {/* <BottomTab/> */}
    </View>
  );
};
export default EditPersonalDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  outerContainer: {
    backgroundColor: AppColors.offwhite,
    alignItems: 'center',
  },
  innerContainer: {
    // height: '92%',
    width: '91%',
    backgroundColor: AppColors.shineblue,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  input: {
    height: 35,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: AppColors.white,
    borderRadius: 20,
  },
  headingtext: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.white,
  },
  heading: {
    marginTop: 20,
  },

  row: {
    flexDirection: 'row',
  },
  image: {
    width: 17,
    height: 20,
    marginHorizontal: 10,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  Image: {
    width: 17,
    height: 20,
    // marginHorizontal: 10,
    resizeMode: 'contain',
    marginLeft: 6,
  },
  text: {
    fontWeight: '500',
    fontSize: 12,
    color: AppColors.white,
  },
  // loginButton: {
  //   width: '50%',
  //   alignSelf: 'center',
  //    marginVertical:10
  // },
  // loginButtonContent: {
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   height: 30,
  //   borderRadius: 20,
  //   backgroundColor: AppColors.golden,
  //   width: 162,
  // },
  // loginButtonText: {
  //   color: AppColors.Loginblack,
  //   fontSize: 12,
  //   fontWeight: '600',
  // },
  loginButton: {
    width: '50%',
    alignSelf: 'center',
    // justifyContent:'space-evenly',
    marginBottom: 25,
    marginTop: 5,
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
});
