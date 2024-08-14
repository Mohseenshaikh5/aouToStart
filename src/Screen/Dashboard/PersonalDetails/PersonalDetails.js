import { StyleSheet, Text, TextInput, View, Image,TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppColors from '../../../Constant/AppColors'
import CountryPicker, { Flag } from 'react-native-country-picker-modal'
// import CountryPicker from 'react-native-country-picker-modal'
import DatePicker from 'react-native-date-picker'
import AppImage from '../../../Constant/AppImage'
import { Switch } from 'react-native-switch'
import BottomTab from '../../../Components/BottomTab'

const PersonalDetails = () => {
  const [countryCode, setCountryCode] = useState('IN')
  const [country, setCountry] = useState(null)
  const [countryIsVisible, setCountryIsVisible] = useState(false)
  const [alternateNumber, setAlternateNumber] = useState('IN')
  const [number, setNumber] = useState(null)
  const [numberIsVisible, setNumberIsVisible] = useState(false)
  
   const [date, setDate] = useState(new Date())
   const [open, setOpen] = useState(false)
   const [isEnabled, setIsEnabled] = useState(false);
   const [countryPhoneNum, setCountryPhoneNum] = useState('IN')
   const [phoneNum, setPhoneNum] = useState(null)
   const [countryphonenumIsVisible, setCountryPhoneNumIsVisible] = useState(false)
   const toggleSwitch = () => setIsEnabled(previousState => !previousState);
 
  return (
    <View style={styles.container}>
      <CustomeHeaderBack 
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
      />
      <ScrollView>
      <View style={styles.outerContainer}>
        <View style={styles.innerContainer}>
          <View style={styles.heading}>
            <Text style={styles.headingtext}>Personal Details</Text>
          </View>

          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>First Name*</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20 }}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Last Name*</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20 }}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Phone No*</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row' }}>
              <View style={{height:35,width:80,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              <CountryPicker
        {...{
          countryCode,
          withFlag:true,
          withCountryNameButton:false,
          withAlphaFilter:true,
          withCallingCode:true,
          withEmoji:true,
          // onSelect:(country)=>{
          //   setCountryIsVisible(false)
          //   setCountryCode(country.cca2)
          //   setCountry(country)
  
          // }
          onSelect:(phoneNum)=>{
            setCountryPhoneNumIsVisible(false)
            setCountryPhoneNum(phoneNum.cca2)
            setPhoneNum(countryPhoneNum)
          }
          // onSelect,
        }}
        onClose={()=>{setCountryPhoneNumIsVisible(false)}}
        visible={countryphonenumIsVisible}
      />
        
        <Text onPress={()=>{setCountryIsVisible(true)}}>+{country?.callingCode??'91'}</Text>

     
              </View>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>
          
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Alternate Mobile Number</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row' }}>
              <View style={{height:35,width:80,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              <CountryPicker
        {...{
          countryCode,
          withFlag:true,
          withCountryNameButton:false,
          withAlphaFilter:true,
          withCallingCode:true,
          withEmoji:true,
          onSelect:(number)=>{
          setNumberIsVisible(false)
          setAlternateNumber(alternateNumber.cca2)
          setNumber(number)
          }
          // onSelect,
        }}
        onClose={()=>{setNumberIsVisible(false)}}
        visible={numberIsVisible}
      />
        
        <Text onPress={()=>{setNumberIsVisible(true)}}>+{country?.callingCode??'91'}</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Date of Birth</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20,height: 35,
             padding: 10,
             backgroundColor: AppColors.white,
             borderRadius: 20,}}>
          <TouchableOpacity onPress={() => setOpen(true)} style={styles.datePicker}>
                <Text>{date.toDateString()}</Text>
              </TouchableOpacity>
             <DatePicker
                
                        modal
                        open={open}
                        date={date}
                        onConfirm={(date) => {
                          setOpen(false)
                          setDate(date)
                        }}
                        onCancel={() => {
                          setOpen(false)
                        }}
               
              />
            </View>
          </View> 
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Email ID</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20 }}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
         
     <View style={{flexDirection:'row',top:15}}>      
   <View style={{marginLeft:5}}>
  <Text style={styles.text}>Select Gender</Text>

</View>
<View style={styles.row}>
        <Image
          source={isEnabled ? AppImage.maleinactive : AppImage.maleactive}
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
          source={isEnabled ? AppImage.femaleactive : AppImage.femaleinactive}
          style={styles.Image}
        />
      </View>
</View>
</View>

<View style={{ marginTop: 15, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ margin:5}}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Nationality*</Text>
            </View>
            <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row' }}>
              <View style={{height:35,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              
              <CountryPicker
        
        {...{
          countryCode,
          withFlag:true,
          
          withCountryNameButton:true,
          withAlphaFilter:true,
          withCallingCode:true,
          withEmoji:true,
          onSelect:(country)=>{
            // console.log("object",coun)
            setCountryIsVisible(false)
            setCountryCode(country.cca2)
            setCountry(country)
          }
          // onSelect,
        }}
       
        onClose={()=>{setCountryIsVisible(false)}}
        visible={countryIsVisible}
    
       
      />
      <Text>{countryCode}</Text>
        
        {/* <Text onPress={()=>{setCountryIsVisible(true)}}>+{country?.callingCode??'91'}</Text> */}
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditBilling')}> 
            <View style={styles.loginButtonContent}>
              <Text style={styles.loginButtonText}>Edit Profile</Text>
            </View>
          </TouchableOpacity>
</View>

</View></ScrollView>
<BottomTab/>
</View>


   
  
  );
}
export default PersonalDetails
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  outerContainer: {
    backgroundColor: 'white',
    justifyContent: 'center',
     alignItems: 'center',
     paddingBottom:80
  },
   innerContainer: {
    // height: '92%',
    width: '91%',
    backgroundColor: AppColors.Blue,
    borderRadius: 20,
    alignItems: 'center'
  },
  input: {
    height: 35,
    padding: 10,
    backgroundColor: AppColors.white,
    borderRadius: 20,
  },
  headingtext: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.white,
  },
  heading: {
    marginTop: 20
  },
  
  row: {
    flexDirection: 'row',
     marginLeft:165
     
  },
  image: {
    width: 17,
    height: 20,
    marginHorizontal: 10,
    resizeMode:'contain',
    marginLeft:5
  },
  Image:{
    width: 17,
    height: 20,
    // marginHorizontal: 10,
    resizeMode:'contain',
    marginLeft:6
  },
  text:{
    fontWeight:'500',
    fontSize:12,
    color:AppColors.white,
    
  },
  loginButton: {
    width: '50%',
    alignSelf: 'center',
     marginVertical:10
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

// // export default PersonalDetails;
// // import React, { useState } from 'react'
// // import { Button } from 'react-native'
// // import DatePicker from 'react-native-date-picker'

// //  const PersonalDetails=() => {
// //   const [date, setDate] = useState(new Date())
// //   const [open, setOpen] = useState(false)

// //   return (
// //     <>
// //       <Button title="Open" onPress={() => setOpen(true)} />
// //       <DatePicker
// //         modal
// //         open={open}
// //         date={date}
// //         onConfirm={(date) => {
// //           setOpen(false)
// //           setDate(date)
// //         }}
// //         onCancel={() => {
// //           setOpen(false)
// //         }}
// //       />
// //     </>
  
// //   )
// // }
// // export default PersonalDetails
