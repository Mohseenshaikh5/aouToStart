// import { StyleSheet, Text, TextInput, View, Image,TouchableOpacity, ScrollView } from 'react-native'
// import React, { useState } from 'react'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import AppColors from '../../../Constant/AppColors'
// import CountryPicker, { Flag } from 'react-native-country-picker-modal'
// import DatePicker from 'react-native-date-picker'
// import AppImage from '../../../Constant/AppImage'
// import { Switch } from 'react-native-switch'
// import BottomTab from '../../../Components/BottomTab'
// import BackButton from '../../../Components/BackButton'

// const PersonalDetails = ({navigation}) => {
//   const [countryCode, setCountryCode] = useState('IN')
//   const [country, setCountry] = useState(null)
//   const [countryIsVisible, setCountryIsVisible] = useState(false)

//   // const [phoneNumber, setPhoneNumber] = useState('');
//   // const [alternatePhoneNumber, setAlternatePhoneNumber] = useState('');


//   const [alternateNumber, setAlternateNumber] = useState('IN')
//   const [number, setNumber] = useState(null)
//   const [numberIsVisible, setNumberIsVisible] = useState(false)

//   const [alternateCountryCode, setAlternateCountryCode] = useState('IN')
//   const [alternateCountry, setAlternateCountry] = useState(null)
//   const [alternateCountryIsVisible, setAlternateCountryIsVisible] = useState(false)
  
  
//    const [date, setDate] = useState(new Date())
//    const [open, setOpen] = useState(false)
//    const [isEnabled, setIsEnabled] = useState(false);
   
//    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
//    const formatDate = (date) => {
//     const options = { day: '2-digit', month: 'long', year: 'numeric' };
//     return date.toLocaleDateString('en-GB', options).replace(',', '').replace(/ /g, '-');
//   }
  
//   return (
//     <View style={styles.container}>
//       {/* <CustomeHeaderBack 
//         backgroundColor={AppColors.white}
//         title={''}
//         titleColor={AppColors.white}
//       /> */}
//             <BackButton navigation={navigation} />

//       <ScrollView>
//       <View style={styles.outerContainer}>
//         <View style={styles.innerContainer}>
//           <View style={styles.heading}>
//             <Text style={styles.headingtext}>Personal Details</Text>
//           </View>

//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

//             <View style={{ margin: 5 }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>First Name*</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,borderWidth:1,borderColor:AppColors.Line}}>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Enter your text here'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
//           </View>

//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
//             <View style={{ margin: 5 }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Last Name*</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Enter your text here'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
//           </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

//             <View style={{ margin: 5 }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Phone No*</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row',borderWidth:1,borderColor:AppColors.Line }}>
//               <View style={{height:35,width:80,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
//               <CountryPicker
//         {...{
//           countryCode:alternateCountryCode,
//           withFlag:true,
//           withCountryNameButton:false,
//           withAlphaFilter:true,
//           withCallingCode:true,
//           withEmoji:true,
//           // onSelect:(country)=>{
//           //   setCountryIsVisible(false)
//           //   setCountryCode(country.cca2)
//           //   setCountry(country)
  
//           // }
//           onSelect:(data)=>{
//             setAlternateCountryIsVisible(false)
//             setAlternateCountryCode(data.cca2)
//             setAlternateCountry(data)
//           }
//           // onSelect,
//         }}
//         onClose={()=>{setAlternateCountryIsVisible(false)}}
//         visible={alternateCountryIsVisible}
//       />
        
//         <Text onPress={()=>{setAlternateCountryIsVisible(true)}}>+{alternateCountry?.callingCode??'91'}</Text>

     
//               </View>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Enter your text here'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
//           </View>
          
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

//             <View style={{ margin: 5 }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Alternate Mobile Number</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row',borderWidth:1,borderColor:AppColors.Line }}>
//               <View style={{height:35,width:80,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
//               <CountryPicker
//         {...{
//           countryCode:alternateNumber,
//           withFlag:true,
//           withCountryNameButton:false,
//           withAlphaFilter:true,
//           withCallingCode:true,
//           withEmoji:true,
//           onSelect:(number)=>{
//             setNumberIsVisible(false)
//           setAlternateNumber(number.cca2)
//           setNumber(number)
//           }
//           // onSelect,
//         }}
//         onClose={()=>{setNumberIsVisible(false)}}
//         visible={numberIsVisible}
//       />
        
//         <Text onPress={()=>{setAlternateCountryIsVisible(true)}}>+{number?.callingCode??'91'}</Text>
//               </View>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Enter your text here'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
//           </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

//             <View style={{ margin: 5 }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Date of Birth</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,height: 35,
//              padding:8,
//               paddingLeft:15,
//              backgroundColor: AppColors.white,
//              borderRadius: 20,borderWidth:1,borderColor:AppColors.Line}}>
//           <TouchableOpacity onPress={() => setOpen(true)} style={styles.datePicker}>
//                 {/* <Text>{date.toDateString()}</Text> */}
//                 <Text>{formatDate(date)}</Text>

                
//               </TouchableOpacity>
//              <DatePicker
                
//                         modal
//                         open={open}
//                         date={date}
//                         onConfirm={(date) => {
//                           setOpen(false)
//                           setDate(date)
//                         }}
//                         onCancel={() => {
//                           setOpen(false)
//                         }}
               
//               />
//             </View>
//           </View> 
//           {/* <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}> */}
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

//             <View style={{ margin: 5 }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Email ID</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,borderWidth:1,borderColor:AppColors.Line }}>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Enter your text here'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
         
//      <View style={{flexDirection:'row',top:15,justifyContent:'space-between'}}>      
//    <View style={{marginLeft:5}}>
//   <Text style={styles.text}>Select Gender</Text>
// </View>

// <View style={styles.row}>
//         <Image
//           source={isEnabled ? AppImage.maleinactive : AppImage.maleactive}
//           style={styles.image}
//         />
//         {/* <Switch
//           value={isEnabled}
//           onValueChange={toggleSwitch}
//           disabled={false}
//           activeText={''}
//           inActiveText={''}
//           circleSize={20}
//           switchWidthMultiplier={2} 
//           circleBorderWidth={3}
//           backgroundActive={AppColors.pink}
//           backgroundInactive={AppColors.faintblue}
//           circleBorderActiveColor={AppColors.pink}
//           circleBorderInactiveColor={AppColors.faintblue}
         
//           circleActiveColor={AppColors.white}
//           circleInActiveColor={AppColors.white}
//         /> */}
//         <View style={{width:50,height:20,backgroundColor:AppColors.faintblue,borderRadius:100}}>
//          <View style={{width:20,height:20,backgroundColor:AppColors.pink,borderRadius:20}}></View> 
//         </View>
//         <Image
//           source={isEnabled ? AppImage.femaleactive : AppImage.femaleinactive}
//           style={styles.Image}
//         />
//       </View>
// </View>
// </View>


//            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

//             <View style={{ margin:5}}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Nationality*</Text>
//             </View>
//             <View style={{ width:'100%', backgroundColor: AppColors.faintblue, borderRadius: 20,flexDirection:'row',justifyContent:'center',alignItems:'center' }}>
//               <View style={{height:35,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              
//               <CountryPicker
        
//         {...{
//           countryCode,
//           withFlag:true,
//           withCountryNameButton:false,
//           withAlphaFilter:true,
//           withCallingCode:false,
//           withEmoji:true,
//           onSelect:(country)=>{
//             console.log("object",country)
//             setCountryIsVisible(false)
//             setCountryCode(country.cca2)
//             setCountry(country)
//           }
//           // onSelect,
//         }}
       
//         onClose={()=>{setCountryIsVisible(false)}}
//         visible={countryIsVisible}
    
       
//       />
//       {/* <Text>{countryCode}</Text> */}
        
//          <Text  style={{color:AppColors.FullWhite,fontSize:12,fontWeight:600}}onPress={()=>{setCountryIsVisible(true) }}> {country?.cca2} - {country?.name}</Text> 
//               </View>
//             </View>
//           </View>
//           <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditPersonalDetails')}> 
//             <View style={styles.loginButtonContent}>
//               <Text style={styles.loginButtonText}>Edit Profile</Text>
//             </View>
//           </TouchableOpacity>
// </View>

// </View></ScrollView>
// <BottomTab/>
// </View>
//   );
// }
// export default PersonalDetails
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   outerContainer: {
//     backgroundColor:AppColors.offwhite,
//      alignItems: 'center',
    
//   },
//    innerContainer: {
//     // height: '92%',
//     width: '91%',
//     backgroundColor: AppColors.shineblue,
//     borderRadius: 13,
//     alignItems: 'center',
//     marginTop:10

//   },
//   input: {
//     height: 35,
//     paddingHorizontal: 15,
//     paddingVertical:8,
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
    
    
    
//   },
//   headingtext: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: AppColors.white,
//   },
//   heading: {
//     marginTop: 20
//   },
  
//   row: {
//     flexDirection: 'row',
    
    
    
     
//   },
//   image: {
//     width: 17,
//     height: 20,
//     marginHorizontal: 10,
//     resizeMode:'contain',
//     marginLeft:5
//   },
//   Image:{
//     width: 17,
//     height: 20,
//     // marginHorizontal: 10,
//     resizeMode:'contain',
//     marginLeft:6
//   },
//   text:{
//     fontWeight:'500',
//     fontSize:12,
//     color:AppColors.white,
    
//   },
//   loginButton: {
//     width: '50%',
//     alignSelf: 'center',
//      marginVertical:10
//   },
//   loginButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     borderRadius: 20,
//     backgroundColor: AppColors.golden,
//     width: 162,
//   },
//   loginButtonText: {
//     color: AppColors.Loginblack,
//     fontSize: 12,
//     fontWeight: '600',
//   },
// });

{/* {/* // import { StyleSheet, Text, TextInput, View, Image, TouchableOpacity, ScrollView } from 'react-native';
// import React, { useState } from 'react';
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack';
// import AppColors from '../../../Constant/AppColors';
// import CountryPicker from 'react-native-country-picker-modal';
// import DatePicker from 'react-native-date-picker';
// import AppImage from '../../../Constant/AppImage';
// import BottomTab from '../../../Components/BottomTab';
// import BackButton from '../../../Components/BackButton';

// const PersonalDetails = ({ navigation }) => { */}
{/* //   const [countryCode, setCountryCode] = useState('IN');
//   const [country, setCountry] = useState(null);
//   const [countryIsVisible, setCountryIsVisible] = useState(false);

//   const [alternateNumber, setAlternateNumber] = useState('IN');
//   const [number, setNumber] = useState(null);
//   const [numberIsVisible, setNumberIsVisible] = useState(false);

//   const [alternateCountryCode, setAlternateCountryCode] = useState('IN');
//   const [alternateCountry, setAlternateCountry] = useState(null);
//   const [alternateCountryIsVisible, setAlternateCountryIsVisible] = useState(false);

//   const [date, setDate] = useState(new Date());
//   const [open, setOpen] = useState(false);
//   const [isEnabled, setIsEnabled] = useState(false);
  
//   const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  
//   const formatDate = (date) => { */}
{/* //     const options = { day: '2-digit', month: 'long', year: 'numeric' };
//     return date.toLocaleDateString('en-GB', options).replace(',', '').replace(/ /g, '-');
//   };
  
//   return (
//     <View style={styles.container}> */}
{/* //       <BackButton navigation={navigation} />

//       <ScrollView>
//         <View style={styles.outerContainer}>
//           <View style={styles.innerContainer}>
//             <View style={styles.heading}>
//               <Text style={styles.headingtext}>Personal Details</Text>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>First Name*</Text>
//               <View style={styles.inputWrapper}>
//                 <TextInput */}
{/* //                   style={styles.input}
//                   placeholder='Enter your text here'
//                   placeholderTextColor={AppColors.gray}
//                 />
//               </View>
//             </View> */}

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Last Name*</Text>
//               <View style={styles.inputWrapper}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder='Enter your text here'
//                   placeholderTextColor={AppColors.gray}
//                 />
//               </View>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Phone No*</Text>
//               <View style={styles.phoneInputWrapper}>
//                 <CountryPicker
//                   {...{
//                     countryCode: alternateCountryCode,
//                     withFlag: true,
//                     withCountryNameButton: false,
//                     withAlphaFilter: true,
//                     withCallingCode: true,
//                     withEmoji: true,
//                     onSelect: (data) => {
//                       setAlternateCountryIsVisible(false);
//                       setAlternateCountryCode(data.cca2);
//                       setAlternateCountry(data);
//                     },
//                   }}
//                   onClose={() => setAlternateCountryIsVisible(false)}
//                   visible={alternateCountryIsVisible}
//                 />
//                 <Text onPress={() => setAlternateCountryIsVisible(true)}>
//                   +{alternateCountry?.callingCode ?? '91'}
//                 </Text>
//                 <TextInput
//                   style={styles.input}
//                   placeholder='Enter your text here'
//                   placeholderTextColor={AppColors.gray}
//                 />
//               </View>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Alternate Mobile Number</Text>
//               <View style={styles.phoneInputWrapper}>
//                 <CountryPicker
//                   {...{
//                     countryCode: alternateNumber,
//                     withFlag: true,
//                     withCountryNameButton: false,
//                     withAlphaFilter: true,
//                     withCallingCode: true,
//                     withEmoji: true,
//                     onSelect: (number) => {
//                       setNumberIsVisible(false);
//                       setAlternateNumber(number.cca2);
//                       setNumber(number);
//                     },
//                   }}
//                   onClose={() => setNumberIsVisible(false)}
//                   visible={numberIsVisible}
//                 />
//                 <Text onPress={() => setAlternateCountryIsVisible(true)}>
//                   +{number?.callingCode ?? '91'}
//                 </Text>
//                 <TextInput
//                   style={styles.input}
//                   placeholder='Enter your text here'
//                   placeholderTextColor={AppColors.gray}
//                 />
//               </View>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Date of Birth</Text>
//               <View style={styles.dateInputWrapper}>
//                 <TouchableOpacity onPress={() => setOpen(true)}>
//                   <Text>{formatDate(date)}</Text>
//                 </TouchableOpacity>
//                 <DatePicker
//                   modal
//                   open={open}
//                   date={date}
//                   onConfirm={(date) => {
//                     setOpen(false);
//                     setDate(date);
//                   }}
//                   onCancel={() => setOpen(false)}
//                 />
//               </View>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Email ID</Text>
//               <View style={styles.inputWrapper}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder='Enter your text here'
//                   placeholderTextColor={AppColors.gray}
//                 />
//               </View>
//             </View>

//             <View style={styles.genderContainer}>
//               <Text style={styles.text}>Select Gender</Text>
            //   <View style={styles.row}>
                // <Image
                //   source={isEnabled ? AppImage.maleinactive : AppImage.maleactive}
                //   style={styles.image}
                // />
                // <TouchableOpacity onPress={toggleSwitch} style={[styles.switchContainer, { backgroundColor: isEnabled ? AppColors.pink : AppColors.faintblue }]}>
                //   <View style={[styles.circle, { alignSelf: isEnabled ? 'flex-end' : 'flex-start', backgroundColor: AppColors.white }]} />
                // </TouchableOpacity>
                // <Image
                //   source={isEnabled ? AppImage.femaleactive : AppImage.femaleinactive}
                //   style={styles.image}
                // />
            //   </View>
            // </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.label}>Nationality*</Text>
//               <View style={styles.phoneInputWrapper}>
//                 <CountryPicker
//                   {...{
//                     countryCode,
//                     withFlag: true,
//                     withCountryNameButton: false,
//                     withAlphaFilter: true,
//                     withCallingCode: false,
//                     withEmoji: true,
//                     onSelect: (country) => {
//                       setCountryIsVisible(false);
//                       setCountryCode(country.cca2);
//                       setCountry(country);
//                     },
//                   }}
//                   onClose={() => setCountryIsVisible(false)}
//                   visible={countryIsVisible}
//                 />
//                 <Text style={styles.countryText} onPress={() => setCountryIsVisible(true)}>
//                   {country?.cca2} - {country?.name}
//                 </Text>
//               </View>
//             </View>

//             <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditPersonalDetails')}> 
//               <View style={styles.loginButtonContent}>
//                 <Text style={styles.loginButtonText}>Edit Profile</Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ScrollView>
//       <BottomTab />
//     </View>
//   );
// };

// export default PersonalDetails;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   outerContainer: {
//     backgroundColor: AppColors.offwhite,
//     alignItems: 'center',
//   },
//   innerContainer: {
//     width: '91%',
//     backgroundColor: AppColors.shineblue,
//     borderRadius: 13,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   heading: {
//     marginTop: 20,
//   },
//   headingtext: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: AppColors.white,
//   },
//   inputContainer: {
//     marginTop: 10,
//     marginHorizontal: 10,
//     justifyContent: 'center',
//     width: '100%',
//     paddingHorizontal: 10,
//   },
//   label: {
//     color: AppColors.white,
//     fontWeight: '500',
//     fontSize: 10,
//     marginBottom: 5,
//   },
//   inputWrapper: {
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: AppColors.Line,
//   },
//   input: {
//     height: 35,
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//   },
//   phoneInputWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: AppColors.Line,
//     height: 35,
//     paddingHorizontal: 10,
//   },
//   dateInputWrapper: {
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//     height: 35,
//     justifyContent: 'center',
//     paddingHorizontal: 15,
//     borderWidth: 1,
//     borderColor: AppColors.Line,
//   },
//   genderContainer: {
//     marginTop: 15,
//     alignItems: 'center',
//   },
//   text: {
//     color: AppColors.white,
//     fontSize: 10,
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 8,
//   },
  // switchContainer: {
  //   width: 50,
  //   height: 20,
  //   borderRadius: 100,
  //   justifyContent: 'center',
  //   paddingHorizontal: 3,
  //   marginHorizontal: 10,
  // },
  // circle: {
  //   width: 20,
  //   height: 20,
  //   borderRadius: 10,
  // },
//   image: {
//     width: 17,
//     height: 20,
//     resizeMode: 'contain',
//   },
//   countryText: {
//     color: AppColors.gray,
//   },
//   loginButton: {
//     width: '100%',
//     height: 45,
//     marginVertical: 30,
//     alignItems: 'center',
//   },
//   loginButtonContent: {
//     backgroundColor: AppColors.brown,
//     borderRadius: 15,
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 40,
//     width: '70%',
//   },
//   loginButtonText: {
//     color: AppColors.white,
//   },
// }); */}
import { StyleSheet, Text, TextInput, View, Image,TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppColors from '../../../Constant/AppColors'
import CountryPicker, { Flag } from 'react-native-country-picker-modal'
import DatePicker from 'react-native-date-picker'
import AppImage from '../../../Constant/AppImage'
import { Switch } from 'react-native-switch'
import BottomTab from '../../../Components/BottomTab'
import BackButton from '../../../Components/BackButton'

const PersonalDetails = ({navigation}) => {
  const [countryCode, setCountryCode] = useState('IN')
  const [country, setCountry] = useState(null)
  const [countryIsVisible, setCountryIsVisible] = useState(false)

  // const [phoneNumber, setPhoneNumber] = useState('');
  // const [alternatePhoneNumber, setAlternatePhoneNumber] = useState('');


  const [alternateNumber, setAlternateNumber] = useState('IN')
  const [number, setNumber] = useState(null)
  const [numberIsVisible, setNumberIsVisible] = useState(false)

  const [alternateCountryCode, setAlternateCountryCode] = useState('IN')
  const [alternateCountry, setAlternateCountry] = useState(null)
  const [alternateCountryIsVisible, setAlternateCountryIsVisible] = useState(false)
  
  
   const [date, setDate] = useState(new Date())
   const [open, setOpen] = useState(false)
   const [isEnabled, setIsEnabled] = useState(false);
   
   const toggleSwitch = () => setIsEnabled(previousState => !previousState);
   const formatDate = (date) => {
    const options = { day: '2-digit', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options).replace(',', '').replace(/ /g, '-');
  }
  
  return (
    <View style={styles.container}>
      {/* <CustomeHeaderBack 
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
      /> */}
            <BackButton navigation={navigation} />

            <ScrollView>
            <View style={[styles.outerContainer,{paddingBottom:100}]}>
      {/* <View style={styles.outerContainer}> */}
        <View style={styles.innerContainer}>
          <View style={styles.heading}>
            <Text style={styles.headingtext}>Personal Details</Text>
          </View>

          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>First Name*</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,borderWidth:1,borderColor:AppColors.Line}}>
              <TextInput
                style={styles.input}
                placeholder='First Name'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Last Name*</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
              <TextInput
                style={styles.input}
                placeholder='Last Name'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Phone No*</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,flexDirection:'row',borderWidth:1,borderColor:AppColors.Line }}>
              <View style={{height:35,width:80,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              <CountryPicker
        {...{
          countryCode:alternateCountryCode,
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
          onSelect:(data)=>{
            setAlternateCountryIsVisible(false)
            setAlternateCountryCode(data.cca2)
            setAlternateCountry(data)
          }
          // onSelect,
        }}
        onClose={()=>{setAlternateCountryIsVisible(false)}}
        visible={alternateCountryIsVisible}
      />
        
        <Text onPress={()=>{setAlternateCountryIsVisible(true)}}>+{alternateCountry?.callingCode??'91'}</Text>

     
              </View>
              <TextInput
                style={styles.input}
                placeholder='Phone no.'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>
          
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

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
                placeholder='Phone no.'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Date of Birth</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,height: 35,
             padding:8,
              paddingLeft:15,
             backgroundColor: AppColors.white,
             borderRadius: 20,borderWidth:1,borderColor:AppColors.Line}}>
          <TouchableOpacity onPress={() => setOpen(true)} style={styles.datePicker}>
                {/* <Text>{date.toDateString()}</Text> */}
                <Text>{formatDate(date)}</Text>

                
              </TouchableOpacity>
             <DatePicker
                //  is24hourSource='locale'
                //  locale='us'
                        modal
                        open={open}
                        date={date}
                        mode='date'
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
          {/* <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}> */}
          <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

            <View style={{ margin: 5 }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Email ID</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20,borderWidth:1,borderColor:AppColors.Line }}>
              <TextInput
                style={styles.input}
                placeholder='Email ID'
                placeholderTextColor={AppColors.gray}
              />
            </View>
         
     <View style={{flexDirection:'row',top:15,justifyContent:'space-between'}}>      
   <View style={{marginLeft:5}}>
  <Text style={styles.text}>Select Gender</Text>
</View>

<View style={styles.row}>
<Image
                  source={isEnabled ? AppImage.maleinactive : AppImage.maleactive}
                  style={styles.image}
                />
                <TouchableOpacity onPress={toggleSwitch} style={[styles.switchContainer, { backgroundColor: isEnabled ? AppColors.pink : AppColors.faintblue }]}>
                  <View style={[styles.circle, { alignSelf: isEnabled ? 'flex-end' : 'flex-start', backgroundColor: AppColors.white }]} />
                </TouchableOpacity>
                <Image
                  source={isEnabled ? AppImage.femaleactive : AppImage.femaleinactive}
                  style={styles.image}
                />
        {/* <Image
          source={isEnabled ? AppImage.maleinactive : AppImage.maleactive}
          style={styles.image}
        /> */}
        {/* <Switch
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
        /> */}
        {/* <View style={{width:50,height:20,backgroundColor:AppColors.faintblue,borderRadius:100}}>
         <View style={{width:20,height:20,backgroundColor:AppColors.pink,borderRadius:20}}></View> 
        </View>
        <Image
          source={isEnabled ? AppImage.femaleactive : AppImage.femaleinactive}
          style={styles.Image}
        /> */}
      </View>
</View>
</View>


           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>

            <View style={{ margin:5}}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Nationality*</Text>
            </View>
            <View style={{ width:'100%', backgroundColor: AppColors.faintblue, borderRadius: 20,flexDirection:'row',justifyContent:'center',alignItems:'center' }}>
              <View style={{height:35,flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
              
              <CountryPicker
        
        {...{
          countryCode,
          withFlag:true,
          withCountryNameButton:false,
          withAlphaFilter:true,
          withCallingCode:false,
          withEmoji:true,
          onSelect:(country)=>{
            console.log("object",country)
            setCountryIsVisible(false)
            setCountryCode(country.cca2)
            setCountry(country)
          }
          // onSelect,
        }}
       
        onClose={()=>{setCountryIsVisible(false)}}
        visible={countryIsVisible}
    
       
      />
      {/* <Text>{countryCode}</Text> */}
        
         <Text  style={{color:AppColors.FullWhite,fontSize:12,fontWeight:600}}onPress={()=>{setCountryIsVisible(true) }}> {country?.cca2} - {country?.name}</Text> 
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditPersonalDetails')}> 
            <View style={styles.loginButtonContent}>
              <Text style={styles.loginButtonText}>Edit Profile</Text>
            </View>
          </TouchableOpacity>
</View>

</View></ScrollView>
{/* <BottomTab/> */}
</View>
  );
}
export default PersonalDetails
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  outerContainer: {
    backgroundColor:AppColors.offwhite,
     alignItems: 'center',
    
  },
   innerContainer: {
    // height: '92%',
    width: '91%',
    backgroundColor: AppColors.shineblue,
    borderRadius: 13,
    alignItems: 'center',
    marginTop:10

  },
  input: {
    height: 35,
    paddingHorizontal: 15,
    paddingVertical:8,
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
    
    
    
     
  },
  switchContainer: {
    width: 50,
    height: 24,
    borderRadius: 100,
    justifyContent: 'center',
    paddingHorizontal: 3,
    //  marginHorizontal: 10,
  },
  circle: {
    width: 18,
    height: 18,
    borderRadius: 10,
  },
  image: {
    width: 17,
    height: 20,
    marginHorizontal: 10,
    resizeMode:'contain',
    // marginLeft:5
  },
  Image:{
    width: 17,
    height: 20,
    marginHorizontal: 10,
    resizeMode:'contain',
    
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
