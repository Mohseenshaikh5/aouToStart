// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Switch,
//   Image,
//   SafeAreaView,
//   ScrollView,
// } from 'react-native';
// import AppImage from '../../../Constant/AppImage';
// import AppFonts from '../../../Constant/AppFonts';
// import AppColors from '../../../Constant/AppColors';
// import App from '../../../../App';
// import {useNavigation} from '@react-navigation/native';
// import DatePicker from 'react-native-date-picker';
// import DropdownExample from './Droplocation';
// import EditableDropdownExample from './Droplocation';
// import Dropp from './Dropp';
// import DropTwo from './DropTwo';

// const CarBookingScreen = () => {
//   const [isAbove21, setIsAbove21] = useState(true);
//   const [selectedTab, setSelectedTab] = useState('Daily Rental'); // State for selected tab
//   const [isYesSelected, setIsYesSelected] = useState(true); // Default state to "Yes"
//   const toggleSwitch = () => setIsAbove21(previousState => !previousState);
//   const navigation = useNavigation();
//   const [date, setDate] = useState(new Date());
//   const [returnDate, setReturnDate] = useState(new Date());
//   const [openPickUpDatePicker, setOpenPickUpDatePicker] = useState(false);
//   const [openReturnDatePicker, setOpenReturnDatePicker] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [datetwo, setDatetwo] = useState(new Date());

//   const [openReturnDatePickertwo, setOpenReturnDatePickertwo] = useState(false);
//   const [opentwo, setOpentwo] = useState(false);

//   const [isEnabled, setIsEnabled] = useState(false);

//   const [pickup, setpickup] = useState('Aurangabad');
//   const [Drop, setDrop] = useState('Aurangabad');
//   const formatDate = date => {
//     const options = {day: '2-digit', month: 'long', year: 'numeric'};
//     return date
//       .toLocaleDateString('en-GB', options)
//       .replace(',', '')
//       .replace(/ /g, '-');
//   };
//   const formatDateTime = date => {
//     const options = {
//       weekday: 'short',
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: 'numeric',
//       minute: 'numeric',
//     };
//     return date.toLocaleDateString('en-US', options);
//   };
//   const formatDateTimeReturn = returnDate => {
//     const options = {
//       weekday: 'short',
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: 'numeric',
//       minute: 'numeric',
//     };
//     return returnDate.toLocaleDateString('en-US', options);
//   };

//   const formatDateTimetwo = datetwo => {
//     const options = {
//       weekday: 'short',
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: 'numeric',
//       minute: 'numeric',
//     };
//     return datetwo.toLocaleDateString('en-US', options);
//   };
//   const formatDateTimeReturntwo = returnDatetwo => {
//     const options = {
//       weekday: 'short',
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: 'numeric',
//       minute: 'numeric',
//     };
//     return returnDatetwo.toLocaleDateString('en-US', options);
//   };

//   const [selectedOption, setSelectedOption] = useState('no');

//   const renderTabContent = () => {
//     if (selectedTab === 'Daily Rental') {
//       return (
//         <View style={{flex: 1}}>
//           {/* Content specific to Daily Rental tab */}
//           <View style={styles.inputContainer}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 marginTop: 10,
//               }}>
//               <Image
//                 source={AppImage.locationn}
//                 style={{width: 11, height: 14}}
//                 resizeMode="contain"
//               />
//               <Text style={styles.label}>Pick-Up Location</Text>
//             </View>

//             <TextInput
//               style={styles.input}
//               placeholder="Enter  Pick-Up Location"
//               placeholderTextColor={'#CBCBCB'}
//               // placeholderTextColor={AppColors.Tab}
//               value={pickup}
//               onChangeText={pickup => setpickup(pickup)}
//             />
//           </View>
//           <Text style={styles.subheader}>Deliver to me?</Text>
//           <View style={[styles.containerr,{marginBottom:10}]}>
//             <Text
//               style={{
//                 color: AppColors.shineblue,
//                 fontFamily: AppFonts.RubikBold,
//                 fontSize: 10,
//                 width:"50%"
//               }}>
//             Diffrent Drop-off Location?
//             </Text>
//             <View style={styles.toggleContainer}>
//               <TouchableOpacity
//                 style={[
//                   styles.toggleButton,
//                   selectedOption === 'yes' && styles.activeButton,
//                 ]}
//                 onPress={() => setSelectedOption('yes')}>
//                 <Text
//                   style={[
//                     styles.toggleText,
//                     selectedOption === 'yes' && styles.activeText,
//                   ]}>
//                   Yes
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[
//                   styles.toggleButton,
//                   selectedOption === 'no' && styles.activeButton,
//                 ]}
//                 onPress={() => setSelectedOption('no')}>
//                 <Text
//                   style={[
//                     styles.toggleText,
//                     selectedOption === 'no' && styles.activeText,
//                   ]}>
//                   No
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           {/* <View style={styles.inputContainer}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 marginTop: 10,
//               }}>
//               <Image
//                 source={AppImage.locationn}
//                 style={{width: 11, height: 14}}
//                 resizeMode="contain"
//               />
//               <Text style={styles.label}>Drop-off Location</Text>
//             </View>

//             <TextInput
//               style={styles.input}
//               placeholder="Enter  Drop-off Location"
//               placeholderTextColor={'#CBCBCB'}
//               // placeholderTextColor={AppColors.Tab}
//               value={Drop}
//               onChangeText={Drop => setDrop(Drop)}
//             />
//           </View> */}
//           <Dropp/>
//           <Text style={styles.subheader}>Collect from me?</Text>

//           <View style={styles.dateTimeContainer}>
//             <View style={styles.dateTimeInputContainer}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   marginTop: 10,
//                 }}>
//                 <Image
//                   source={AppImage.calender}
//                   style={{width: 13.15, height: 12, resizeMode: 'contain'}}
//                 />

//                 <Text style={styles.label}>Pick-up Date / Time</Text>
//               </View>

//               {/* <TouchableOpacity
//                   onPress={() => setOpen(true)}
//                   style={styles.datePicker}>
//                   <Text>{date.toDateString()}</Text>
//                   <Text>{formatDate(date)}</Text>
//                   <Text style={styles.input}>{formatDate(date)}</Text>
//                   <Text style={[styles.input, {marginTop: -20}]}>10:30 AM </Text>
//                 </TouchableOpacity> */}
//               <TouchableOpacity
//                 onPress={() => setOpen(true)}
//                 style={styles.datePicker}>
//                 <Text style={styles.input}>{formatDateTime(date)}</Text>
//               </TouchableOpacity>
//               <DatePicker
//                 modal
//                 open={open}
//                 date={date}
//                 onConfirm={date => {
//                   setOpen(false);
//                   setDate(date);
//                 }}
//                 onCancel={() => {
//                   setOpen(false);
//                 }}
//               />
//             </View>
//             <View style={styles.dateTimeInputContainer}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   marginTop: 10,
//                 }}>
//                 <Image
//                   source={AppImage.calender}
//                   style={{width: 13.15, height: 12, resizeMode: 'contain'}}
//                 />

//                 <Text style={styles.label}>Return Date </Text>
//               </View>
//               {/* <TouchableOpacity
//                 onPress={() => setOpenReturnDatePicker(true)}
//                 style={styles.datePicker}>
//                 <Text style={styles.input}>{formatDate(returnDate)}</Text>
//                 <Text style={[styles.input, { marginTop: -20 }]}>10:30 AM </Text>
//               </TouchableOpacity> */}
//               <TouchableOpacity
//                 onPress={() => setOpenReturnDatePicker(true)}
//                 style={styles.datePicker}>
//                 <Text style={styles.input}>
//                   {formatDateTimeReturn(returnDate)}
//                 </Text>
//               </TouchableOpacity>
//               <DatePicker
//                 modal
//                 open={openReturnDatePicker}
//                 date={returnDate}
//                 onConfirm={date => {
//                   setOpenReturnDatePicker(false);
//                   setReturnDate(date);
//                 }}
//                 onCancel={() => {
//                   setOpenReturnDatePicker(false);
//                 }}
//               />
//             </View>
//           </View>
//           <Text style={[styles.subheader]}>Coupon Code</Text>

//           <View style={styles.inputContainerCoupen}>
//             <TextInput
//               style={styles.inputCoupen}
//               placeholder="Enter Your Coupon code"
//               placeholderTextColor={'#CBCBCB'}
//             />
//           </View>

//           <View style={styles.containerr}>
//             <Text
//               style={{
//                 color: AppColors.shineblue,
//                 fontFamily: AppFonts.RubikBold,
//                 fontSize: 10,
//               }}>
//               Age is above 21?
//             </Text>
//             <View style={styles.toggleContainer}>
//               <TouchableOpacity
//                 style={[
//                   styles.toggleButton,
//                   isYesSelected && styles.activeButton,
//                 ]}
//                 onPress={() => setIsYesSelected(true)}>
//                 <Text
//                   style={[
//                     styles.toggleText,
//                     isYesSelected && styles.activeText,
//                   ]}>
//                   Yes
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[
//                   styles.toggleButton,
//                   !isYesSelected && styles.activeButton,
//                 ]}
//                 onPress={() => setIsYesSelected(false)}>
//                 <Text
//                   style={[
//                     styles.toggleText,
//                     !isYesSelected && styles.activeText,
//                   ]}>
//                   No
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <TouchableOpacity style={styles.button}>
//             <Text style={styles.buttonText}>Find My Car</Text>
//           </TouchableOpacity>
//         </View>
//       );
//     } else if (selectedTab === 'Monthly Subscription') {
//       return (
//         <View style={{flex: 1}}>
//           {/* Content specific to Daily Rental tab */}
//           <View style={styles.inputContainer}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 marginTop: 10,
//               }}>
//               <Image
//                 source={AppImage.locationn}
//                 style={{width: 9, height: 12}}
//                 resizeMode="contain"
//               />

//               <Text style={styles.label}>Pick-Up Location</Text>
//             </View>

//             <TextInput
//               style={styles.input}
//               placeholder="Aurangabad"
//               placeholderTextColor={AppColors.Tab}
//               // value={text}
//               // onChangeText={(newText) => setText(newText)}
//             />
//           </View>
//           <Text style={styles.subheader}>Deliver to me?</Text>

//           {/* <View style={styles.inputContainer}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 marginTop: 10,
//               }}>
//               <Image
//                 source={AppImage.locationn}
//                 style={{width: 9, height: 12}}
//                 resizeMode="contain"
//               />
//               <Text style={styles.label}>Drop-off Location</Text>
//             </View>

//             <TextInput
//               style={styles.input}
//               placeholder="Aurangabad"
//               placeholderTextColor={AppColors.Tab}
//               // value={text}
//               // onChangeText={(newText) => setText(newText)}
//             />
//           </View> */}
//           <DropTwo/>
//           <Text style={styles.subheader}>Collect from me?</Text>

//           <View>
//             <View style={styles.dateTimeInputContainerr}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   marginTop: 10,
//                 }}>
//                 <Image
//                   source={AppImage.calender}
//                   style={{width: 13.15, height: 12, resizeMode: 'contain'}}
//                 />

//                 <Text style={styles.label}>Pick-up Date / Time</Text>
//               </View>

//               <DatePicker
//                 modal
//                 open={opentwo}
//                 date={datetwo}
//                 onConfirm={date => {
//                   setOpentwo(false);
//                   setDatetwo(datetwo);
//                 }}
//                 onCancel={() => {
//                   setOpentwo(false);
//                 }}
//               />

//               <TouchableOpacity
//                 onPress={() => setOpentwo(true)}
//                 style={styles.datePicker}>
//                 <Text style={styles.input}>{formatDateTimetwo(datetwo)}</Text>
//               </TouchableOpacity>
//             </View>
//             <View style={[styles.dateTimeInputContainerr, {marginTop: 10}]}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   marginTop: 10,
//                 }}>
//                 <Image
//                   source={AppImage.clock}
//                   style={{width: 12, height: 12, resizeMode: 'contain'}}
//                 />

//                 <Text style={styles.label}>Duration</Text>
//               </View>
//               <TextInput
//                 style={styles.input}
//                 placeholder="6 Months"
//                 placeholderTextColor={AppColors.Tab}
//                 // value={text}
//                 // onChangeText={(newText) => setText(newText)}
//               />
//             </View>

//             <View style={[styles.dateTimeInputContainerr, {marginTop: 10}]}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   marginTop: 10,
//                 }}>
//                 <Image
//                   source={AppImage.calender}
//                   style={{width: 13.15, height: 12, resizeMode: 'contain'}}
//                 />

//                 <Text style={styles.label}>Return Date </Text>
//               </View>
//               <TouchableOpacity
//                 onPress={() => setOpenReturnDatePicker(true)}
//                 style={styles.datePicker}>
//                 <Text style={styles.input}>
//                   {formatDateTimeReturn(returnDate)}
//                 </Text>
//               </TouchableOpacity>
//               <DatePicker
//                 modal
//                 open={openReturnDatePicker}
//                 date={returnDate}
//                 onConfirm={date => {
//                   setOpenReturnDatePicker(false);
//                   setReturnDate(date);
//                 }}
//                 onCancel={() => {
//                   setOpenReturnDatePicker(false);
//                 }}
//               />
//             </View>
//           </View>
//           <Text style={[styles.subheader, {marginTop: 10}]}>Coupon Code</Text>

//           <View style={styles.inputContainerCoupen}>
//             <TextInput
//               style={styles.inputCoupen}
//               placeholder="Enter Your Coupon code"
//               placeholderTextColor={'#CBCBCB'}
//             />
//           </View>

//           <View style={styles.containerr}>
//             <Text
//               style={{
//                 color: AppColors.shineblue,
//                 fontFamily: AppFonts.RubikBold,
//                 fontSize: 10,
//               }}>
//               Age is above 21?
//             </Text>
//             <View style={styles.toggleContainer}>
//               <TouchableOpacity
//                 style={[
//                   styles.toggleButton,
//                   isYesSelected && styles.activeButton,
//                 ]}
//                 onPress={() => setIsYesSelected(true)}>
//                 <Text
//                   style={[
//                     styles.toggleText,
//                     isYesSelected && styles.activeText,
//                   ]}>
//                   Yes
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[
//                   styles.toggleButton,
//                   !isYesSelected && styles.activeButton,
//                 ]}
//                 onPress={() => setIsYesSelected(false)}>
//                 <Text
//                   style={[
//                     styles.toggleText,
//                     !isYesSelected && styles.activeText,
//                   ]}>
//                   No
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <TouchableOpacity style={styles.button}>
//             <Text style={styles.buttonText}>Find My Car</Text>
//           </TouchableOpacity>

//         </View>

//       );

//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* <EditableDropdownExample/> */}
//       <View style={styles.headerContainer}>
//         <TouchableOpacity onPress={() => navigation.openDrawer()}>
//           <Image source={AppImage.Burger} style={styles.icon} />
//         </TouchableOpacity>

//         <Image source={AppImage.autostradlogo} style={styles.iconn} />
//         <Image source={AppImage.homemessage} style={styles.iconm} />
//       </View>
//       <ScrollView showsVerticalScrollIndicator={false}>
//         <Text style={styles.headerText}>Book your dream car now!</Text>

//         <View style={styles.tabContainert}>
//           <TouchableOpacity
//             style={[
//               styles.tabButton,
//               selectedTab === 'Daily Rental' && styles.activeTab,
//             ]}
//             onPress={() => setSelectedTab('Daily Rental')}>
//             <Text
//               style={[
//                 styles.tabText,
//                 selectedTab === 'Daily Rental' && styles.activeTabText,
//               ]}>
//               Daily Rental
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[
//               styles.tabButton,
//               selectedTab === 'Monthly Subscription' && styles.activeTab,
//             ]}
//             onPress={() => setSelectedTab('Monthly Subscription')}>
//             <Text
//               style={[
//                 styles.tabText,
//                 selectedTab === 'Monthly Subscription' && styles.activeTabText,
//               ]}>
//               Monthly Subscription
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {renderTabContent()}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//     paddingHorizontal: 20,
//     paddingTop: 20,
//   },
//   headerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between', // Evenly distribute space between elements
//     height: 56, // Height of the header
//     backgroundColor: '#fff', // Background color of the header
//   },
//   icon: {
//     width: 28,
//     height: 24,
//     resizeMode: 'contain',
//   },
//   iconm: {
//     width: 24,
//     height: 24,
//     resizeMode: 'contain',
//   },

//   headerText: {
//     fontSize: 14,
//     fontFamily: AppFonts.RubikBold,
//     textAlign: 'center',
//     marginVertical: 5,
//     color: AppColors.Blue,
//   },
//   tabContainer: {
//     flexDirection: 'row',

//     marginBottom: 16,
//     backgroundColor: AppColors.Blue,
//     borderRadius: 50,
//     height: 40,
//     alignItems: 'center',
//   },
//   tabContainert: {
//     flexDirection: 'row',

//     marginBottom: 16,
//     backgroundColor: AppColors.Blue,
//     borderRadius: 50,
//     height: 40,
//     alignItems: 'center',
//   },
//   tabButtont: {
//     flex: 1,
//     margin: 10,

//     alignItems: 'center',
//     borderRadius: 25,
//     marginHorizontal: 5,
//     justifyContent: 'center',
//   },
//   tabButton: {
//     flex: 1,
//     margin: 10,

//     alignItems: 'center',
//     borderRadius: 25,
//     marginHorizontal: 5,
//     justifyContent: 'center',
//   },
//   activeTab: {
//     backgroundColor: AppColors.white,
//     height: 30,
//   },
//   tabText: {
//     color: AppColors.white,
//     fontSize: 12,
//     fontFamily: AppFonts.RubikMedium,
//   },
//   activeTabText: {
//     color: AppColors.Tab,
//     fontSize: 12,
//     fontFamily: AppFonts.RubikMedium,
//   },
//   inputContainer: {
//     marginBottom: 5,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 20,
//   },
//   inputContainerCoupen: {
//     marginBottom: 5,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//     borderRadius: 50,
//     paddingHorizontal: 20,
//     height: 34,
//   },
//   label: {
//     fontSize: 10,
//     color: AppColors.Blue,
//     fontFamily: AppFonts.RubikRegular,
//     paddingLeft: 3,
//   },
//   input: {
//     color: AppColors.Tab,

//     fontSize: 12,
//     fontFamily: AppFonts.RubikSemiBold,
//     paddingVertical: 10,
//   },
//   inputCoupen: {
//     color: AppColors.Tab,

//     fontSize: 12,
//     fontFamily: AppFonts.RubikSemiBold,
//     paddingVertical: 5,
//   },
//   dateTimeContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   dateTimeInputContainer: {
//     flex: 1,
//     marginRight: 8,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 20,
//   },
//   dateTimeInputContainerr: {
//     flex: 1,

//     borderColor: AppColors.blue,
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 20,
//   },
//   switchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   switchGroup: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   switchLabel: {
//     marginHorizontal: 10,
//     fontSize: 14,
//   },
//   button: {
//     backgroundColor: AppColors.lightblue,
//     paddingVertical: 10,
//     borderRadius: 25,
//     alignItems: 'center',
//     alignSelf: 'center',
//     paddingHorizontal: 50,
//     marginTop: 20,
//     marginBottom: 20,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 12,
//     fontFamily: AppFonts.RubikMedium,
//   },
//   iconn: {
//     width: 200,
//     height: 50,
//     resizeMode: 'contain',
//   },
//   subheader: {
//     fontSize: 12,
//     fontFamily: AppFonts.RubikSemiBold,
//     color: AppColors.Tab,
//     alignSelf: 'center',
//     marginBottom: 5,
//   },

//   containerr: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: 5,
//   },
//   toggleContainer: {
//     flexDirection: 'row',
//     borderWidth: 1,
//     borderColor: '#003366', // Border color to match active state
//     borderRadius: 25,
//     overflow: 'hidden',
//     width: "50%", // Adjust width as needed
//     backgroundColor: '#003366',
//     padding: 3,
//     height: 30,
//     // Background color for the entire toggle
//   },
//   toggleButton: {
//     flex: 1,
//     paddingVertical: 2,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#003366', // Default background color (same as container)
//   },
//   activeButton: {
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     // Active button background color
//   },
//   toggleText: {
//     fontSize: 10,
//     color: '#fff', // Default text color (white)
//     fontFamily: AppFonts.RubikBold,
//   },
//   activeText: {
//     color: AppColors.Blue,
//     fontSize: 10,
//     fontFamily: AppFonts.RubikBold,
//   },
// });

// export default CarBookingScreen;
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Image,
  SafeAreaView,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';
import AppColors from '../../../Constant/AppColors';
import App from '../../../../App';
import {useNavigation} from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import DropdownExample from './Droplocation';
import EditableDropdownExample from './Droplocation';
import Dropp from './Dropp';
import DropTwo from './DropTwo';
import FaqScreen from '../../FAQ/List';
import Carousel from 'react-native-reanimated-carousel';
import CarouselCar from '../FAQ/Courousel';
import {title} from 'process';
import {text} from 'stream/consumers';
import NewsletterSubscription from './Newsletter';
const {width, height} = Dimensions?.get('window');

const CarBookingScreen = () => {
  const [isAbove21, setIsAbove21] = useState(true);
  const [selectedTab, setSelectedTab] = useState('Daily Rental'); // State for selected tab
  const [isYesSelected, setIsYesSelected] = useState(true); // Default state to "Yes"
  const toggleSwitch = () => setIsAbove21(previousState => !previousState);
  const navigation = useNavigation();
  const [date, setDate] = useState(new Date());
  const [returnDate, setReturnDate] = useState(new Date());
  const [openPickUpDatePicker, setOpenPickUpDatePicker] = useState(false);
  const [openReturnDatePicker, setOpenReturnDatePicker] = useState(false);
  const [open, setOpen] = useState(false);
  const [datetwo, setDatetwo] = useState(new Date());

  const [openReturnDatePickertwo, setOpenReturnDatePickertwo] = useState(false);
  const [opentwo, setOpentwo] = useState(false);

  const [isEnabled, setIsEnabled] = useState(false);

  const [pickup, setpickup] = useState('Aurangabad');
  const [Drop, setDrop] = useState('Aurangabad');
  const [ViewAll, setViewAll] = useState(false);

  const data = [
    {
      id: '1',
      image: AppImage.Car1,
      title: "Nissan X-Terra - Teacher's Offers",
      text: 'Offer Valid Till 30th September 2024',
    },
    {
      id: '2',
      image: AppImage.Car2,
      title: 'Toyota Camry - Special Discount',
      text: 'Offer Valid Till 15th October 2024',
    },
    {
      id: '3',
      image: AppImage.Car3,
      title: 'Honda Civic - Summer Offer',
      text: 'Offer Valid Till 31st August 2024',
    },
    {
      id: '4',
      image: AppImage.Car4,
      title: 'Honda Civic - Summer Offer',
      text: 'Offer Valid Till 31st August 2024',
    },
  ];
  const Ride = [
    {
      id: '1',
      image: AppImage.dailycomute,
      title: 'Daily Commute',
      text: 'Worried about heading to work safely? We help you unlock comfort, safety and peace of mind with our hygienic, well-sanitized and affordable car rentals. Make your daily commute a breeze in a car rental that is safe inside and stylish outside!',
    },
    {
      id: '2',
      image: AppImage.dailycomute,
      title: 'Daily Commute',
      text: 'Worried about heading to work safely? We help you unlock comfort, safety and peace of mind with our hygienic, well-sanitized and affordable car rentals. Make your daily commute a breeze in a car rental that is safe inside and stylish outside!',
    },
    {
      id: '3',
      image: AppImage.dailycomute,
      title: 'Daily Commute',
      text: 'Worried about heading to work safely? We help you unlock comfort, safety and peace of mind with our hygienic, well-sanitized and affordable car rentals. Make your daily commute a breeze in a car rental that is safe inside and stylish outside!',
    },
  ];
  const Logo = [
    {
      id: '1',
      image: AppImage.mercedes,
      title: 'Mercedes',
      text: '+32',
    },
    {
      id: '2',
      image: AppImage.BMW,
      title: 'BMW',
      text: '+12',
    },
    {
      id: '3',
      image: AppImage.Porsche,
      title: 'Porsche',
      text: '+8',
    },
    {
      id: '4',
      image: AppImage.Renault,
      title: 'Renault',
      text: '+32',
    },
  ];

  const Locationdata = [
    {
      id: '1',
      image: AppImage.mercedes,
      title: 'Dubai',
      text: '+32',
    },
    {
      id: '2',
      image: AppImage.BMW,
      title: 'Sharjha',
      text: '+12',
    },
    {
      id: '3',
      image: AppImage.Porsche,
      title: 'Abu Dhabi',
      text: '+8',
    },
    {
      id: '4',
      image: AppImage.Renault,
      title: 'Al Ain',
      text: '+32',
    },
    {
      id: '4',
      image: AppImage.Renault,
      title: 'Fujairah',
      text: '+32',
    },
    {
      id: '4',
      image: AppImage.Renault,
      title: 'Al Dhanna (Al Ruwais)',
      text: '+32',
    },
    {
      id: '4',
      image: AppImage.Renault,
      title: 'Ras Al Khaimah',
      text: '+32',
    },
  ];
  const Carvalue = [
    {
      id: '1',
      name: 'Mitsubishi Attrage',
      price: '2100 / Month (VAT Excl)',
      image: AppImage.Carlistingcar,
      ac: true,
      transmission: 'Auto',
      seats: 5,
    },
    {
      id: '2',
      name: 'Toyota Fortuner',
      price: '2500 / Month (VAT Excl)',
      image: AppImage.Carlistingcar,
      ac: true,
      transmission: 'Auto',
      seats: 7,
    },
    // Add more car objects as needed
  ];

  const formatDate = date => {
    const options = {day: '2-digit', month: 'long', year: 'numeric'};
    return date
      .toLocaleDateString('en-GB', options)
      .replace(',', '')
      .replace(/ /g, '-');
  };
  const formatDateTime = date => {
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };
  const formatDateTimeReturn = returnDate => {
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    };
    return returnDate.toLocaleDateString('en-US', options);
  };

  const formatDateTimetwo = datetwo => {
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    };
    return datetwo.toLocaleDateString('en-US', options);
  };
  const formatDateTimeReturntwo = returnDatetwo => {
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    };
    return returnDatetwo.toLocaleDateString('en-US', options);
  };

  const [selectedOption, setSelectedOption] = useState('no');

  const renderTabContent = () => {
    if (selectedTab === 'Daily Rental') {
      return (
        <View style={{flex: 1, paddingHorizontal: 20}}>
          {/* Content specific to Daily Rental tab */}
          <View style={styles.inputContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Image
                source={AppImage.locationn}
                style={{width: 11, height: 14}}
                resizeMode="contain"
              />
              <Text style={styles.label}>Pick-Up Location</Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Enter  Pick-Up Location"
              placeholderTextColor={'#CBCBCB'}
              // placeholderTextColor={AppColors.Tab}
              value={pickup}
              onChangeText={pickup => setpickup(pickup)}
            />
          </View>
          <Text style={styles.subheader}>Deliver to me?</Text>
          <View style={[styles.containerr, {marginBottom: 10}]}>
            <Text
              style={{
                color: AppColors.shineblue,
                fontFamily: AppFonts.RubikBold,
                fontSize: 10,
                width: '50%',
              }}>
              Diffrent Drop-off Location?
            </Text>
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  selectedOption === 'yes' && styles.activeButton,
                ]}
                onPress={() => setSelectedOption('yes')}>
                <Text
                  style={[
                    styles.toggleText,
                    selectedOption === 'yes' && styles.activeText,
                  ]}>
                  Yes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  selectedOption === 'no' && styles.activeButton,
                ]}
                onPress={() => setSelectedOption('no')}>
                <Text
                  style={[
                    styles.toggleText,
                    selectedOption === 'no' && styles.activeText,
                  ]}>
                  No
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* <View style={styles.inputContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Image
                source={AppImage.locationn}
                style={{width: 11, height: 14}}
                resizeMode="contain"
              />
              <Text style={styles.label}>Drop-off Location</Text>
            </View>
         

            <TextInput
              style={styles.input}
              placeholder="Enter  Drop-off Location"
              placeholderTextColor={'#CBCBCB'}
              // placeholderTextColor={AppColors.Tab}
              value={Drop}
              onChangeText={Drop => setDrop(Drop)}
            />
          </View> */}
          <Dropp />
          <Text style={styles.subheader}>Collect from me?</Text>

          <View style={styles.dateTimeContainer}>
            <View style={styles.dateTimeInputContainer}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Image
                  source={AppImage.calender}
                  style={{width: 13.15, height: 12, resizeMode: 'contain'}}
                />

                <Text style={styles.label}>Pick-up Date / Time</Text>
              </View>

              {/* <TouchableOpacity
                  onPress={() => setOpen(true)}
                  style={styles.datePicker}>
                  <Text>{date.toDateString()}</Text>
                  <Text>{formatDate(date)}</Text>
                  <Text style={styles.input}>{formatDate(date)}</Text>
                  <Text style={[styles.input, {marginTop: -20}]}>10:30 AM </Text>
                </TouchableOpacity> */}
              <TouchableOpacity
                onPress={() => setOpen(true)}
                style={styles.datePicker}>
                <Text style={styles.input}>{formatDateTime(date)}</Text>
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
            <View style={styles.dateTimeInputContainer}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Image
                  source={AppImage.calender}
                  style={{width: 13.15, height: 12, resizeMode: 'contain'}}
                />

                <Text style={styles.label}>Return Date </Text>
              </View>
              {/* <TouchableOpacity
                onPress={() => setOpenReturnDatePicker(true)}
                style={styles.datePicker}>
                <Text style={styles.input}>{formatDate(returnDate)}</Text>
                <Text style={[styles.input, { marginTop: -20 }]}>10:30 AM </Text>
              </TouchableOpacity> */}
              <TouchableOpacity
                onPress={() => setOpenReturnDatePicker(true)}
                style={styles.datePicker}>
                <Text style={styles.input}>
                  {formatDateTimeReturn(returnDate)}
                </Text>
              </TouchableOpacity>
              <DatePicker
                modal
                open={openReturnDatePicker}
                date={returnDate}
                onConfirm={date => {
                  setOpenReturnDatePicker(false);
                  setReturnDate(date);
                }}
                onCancel={() => {
                  setOpenReturnDatePicker(false);
                }}
              />
            </View>
          </View>
          <Text style={[styles.subheader]}>Coupon Code</Text>

          <View style={styles.inputContainerCoupen}>
            <TextInput
              style={styles.inputCoupen}
              placeholder="Enter Your Coupon code"
              placeholderTextColor={'#CBCBCB'}
            />
          </View>

          <View style={styles.containerr}>
            <Text
              style={{
                color: AppColors.shineblue,
                fontFamily: AppFonts.RubikBold,
                fontSize: 10,
              }}>
              Age is above 21?
            </Text>
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  isYesSelected && styles.activeButton,
                ]}
                onPress={() => setIsYesSelected(true)}>
                <Text
                  style={[
                    styles.toggleText,
                    isYesSelected && styles.activeText,
                  ]}>
                  Yes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  !isYesSelected && styles.activeButton,
                ]}
                onPress={() => setIsYesSelected(false)}>
                <Text
                  style={[
                    styles.toggleText,
                    !isYesSelected && styles.activeText,
                  ]}>
                  No
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('BookingCar')}>
            <Text style={styles.buttonText}>Find My Car</Text>
          </TouchableOpacity>
        </View>
      );
    } else if (selectedTab === 'Monthly Subscription') {
      return (
        <View style={{flex: 1, paddingHorizontal: 20}}>
          {/* Content specific to Daily Rental tab */}
          <View style={styles.inputContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Image
                source={AppImage.locationn}
                style={{width: 9, height: 12}}
                resizeMode="contain"
              />

              <Text style={styles.label}>Pick-Up Location</Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Aurangabad"
              placeholderTextColor={AppColors.Tab}
              // value={text}
              // onChangeText={(newText) => setText(newText)}
            />
          </View>
          <Text style={styles.subheader}>Deliver to me?</Text>

          {/* <View style={styles.inputContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Image
                source={AppImage.locationn}
                style={{width: 9, height: 12}}
                resizeMode="contain"
              />
              <Text style={styles.label}>Drop-off Location</Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Aurangabad"
              placeholderTextColor={AppColors.Tab}
              // value={text}
              // onChangeText={(newText) => setText(newText)}
            />
          </View> */}
          <DropTwo />
          <Text style={styles.subheader}>Collect from me?</Text>

          <View>
            <View style={styles.dateTimeInputContainerr}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Image
                  source={AppImage.calender}
                  style={{width: 13.15, height: 12, resizeMode: 'contain'}}
                />

                <Text style={styles.label}>Pick-up Date / Time</Text>
              </View>

              <DatePicker
                modal
                open={opentwo}
                date={datetwo}
                onConfirm={date => {
                  setOpentwo(false);
                  setDatetwo(datetwo);
                }}
                onCancel={() => {
                  setOpentwo(false);
                }}
              />

              <TouchableOpacity
                onPress={() => setOpentwo(true)}
                style={styles.datePicker}>
                <Text style={styles.input}>{formatDateTimetwo(datetwo)}</Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.dateTimeInputContainerr, {marginTop: 10}]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Image
                  source={AppImage.clock}
                  style={{width: 12, height: 12, resizeMode: 'contain'}}
                />

                <Text style={styles.label}>Duration</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="6 Months"
                placeholderTextColor={AppColors.Tab}
                // value={text}
                // onChangeText={(newText) => setText(newText)}
              />
            </View>

            <View style={[styles.dateTimeInputContainerr, {marginTop: 10}]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Image
                  source={AppImage.calender}
                  style={{width: 13.15, height: 12, resizeMode: 'contain'}}
                />

                <Text style={styles.label}>Return Date </Text>
              </View>
              <TouchableOpacity
                onPress={() => setOpenReturnDatePicker(true)}
                style={styles.datePicker}>
                <Text style={styles.input}>
                  {formatDateTimeReturn(returnDate)}
                </Text>
              </TouchableOpacity>
              <DatePicker
                modal
                open={openReturnDatePicker}
                date={returnDate}
                onConfirm={date => {
                  setOpenReturnDatePicker(false);
                  setReturnDate(date);
                }}
                onCancel={() => {
                  setOpenReturnDatePicker(false);
                }}
              />
            </View>
          </View>
          <Text style={[styles.subheader, {marginTop: 10}]}>Coupon Code</Text>

          <View style={styles.inputContainerCoupen}>
            <TextInput
              style={styles.inputCoupen}
              placeholder="Enter Your Coupon code"
              placeholderTextColor={'#CBCBCB'}
            />
          </View>

          <View style={styles.containerr}>
            <Text
              style={{
                color: AppColors.shineblue,
                fontFamily: AppFonts.RubikBold,
                fontSize: 10,
              }}>
              Age is above 21?
            </Text>
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  isYesSelected && styles.activeButton,
                ]}
                onPress={() => setIsYesSelected(true)}>
                <Text
                  style={[
                    styles.toggleText,
                    isYesSelected && styles.activeText,
                  ]}>
                  Yes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  !isYesSelected && styles.activeButton,
                ]}
                onPress={() => setIsYesSelected(false)}>
                <Text
                  style={[
                    styles.toggleText,
                    !isYesSelected && styles.activeText,
                  ]}>
                  No
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Find My Car</Text>
          </TouchableOpacity>
        </View>
      );
    }
  };

  // Render each card dynamically
  const renderCardItem = ({item}) => (
    <View style={styles.OffersContainer}>
      <View>
        <Image source={item.image} style={styles.carimage} />
      </View>
      <View style={{marginTop: 5}}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <View>
        <Text style={styles.Text}>{item.text}</Text>
      </View>

      {/* Center both buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.more}
          onPress={() => navigation.navigate('SpecialOffer')}>
          <Text style={styles.moreText}>View More Details</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.enquireButton}
          onPress={() => navigation.navigate('QuotationRequest')}>
          <View>
            <Text style={styles.enquireText}>Enquire Now</Text>
          </View>
          <Image source={AppImage.threerightarrow} style={styles.arrowImages} />
          <Image
            source={AppImage.rightarrowwhiteback}
            style={styles.arrowImage}
          />
        </TouchableOpacity>
      </View>
    </View>
    // <View>
    //   <Text style={styles.Text}>{item.text}</Text>
    // </View>

    //   <View style={styles.buttonContainer}>
    //     <TouchableOpacity
    //       style={styles.more}
    //       onPress={() => navigation.navigate('SpecialOffer')}>
    //       <Text style={styles.moreText}>View More Details</Text>
    //     </TouchableOpacity>

    //     <TouchableOpacity
    //       style={styles.enquireButton}
    //       onPress={() => navigation.navigate('QuotationRequest')}>
    //       <View>
    //         <Text style={styles.enquireText}>Enquire Now</Text>
    //       </View>
    //       <Image source={AppImage.threerightarrow} style={styles.arrowImages} />
    //       <Image
    //         source={AppImage.rightarrowwhiteback}
    //         style={styles.arrowImage}
    //       />
    //     </TouchableOpacity>
    //   </View>
    // </View>
  );
  const renderRideItem = ({item}) => (
    <View style={styles.RideContainer}>
      <Image source={item.image} style={styles.dailycomute} />
      <View style={{marginTop: 5}}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <View style={{marginVertical: 5}}>
        <Text style={styles.Text}>{item.text}</Text>
      </View>

      {/* Center both buttons */}
      <View style={styles.buttonContainer}>
        {/* <TouchableOpacity style={styles.more} onPress={() => navigation.navigate("SpecialOffer")} >
            <Text style={styles.moreText}>View More Details</Text>
          </TouchableOpacity>
   */}
        <TouchableOpacity
          style={styles.enquireButtonn}
          onPress={() => navigation.navigate('QuotationRequest')}>
          <View>
            <Text style={styles.enquireTextt}>Enquire Now</Text>
          </View>
          <Image source={AppImage.threerightarrow} style={styles.arrowImages} />
          <Image
            source={AppImage.rightarrowwhiteback}
            style={styles.arrowImage}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
  const Car = ({car}) => (
    <View style={styles.carCards}>
      <Text style={styles.carNames}>{car.name}</Text>
      <Image source={car.image} style={styles.carImage} />

      <View style={styles.carInfos}>
        <View style={styles.featureContainers}>
          <Image
            source={AppImage.Ac}
            style={{width: 34, height: 24, resizeMode: 'contain'}}
          />
          <Text style={[styles.featureIcontexts]}>
            {car.ac ? 'AC' : 'No AC'}
          </Text>
        </View>
        <View style={styles.featureContainers}>
          <Image
            source={AppImage.Auto}
            style={{width: 26, height: 24, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontexts}>{car.transmission}</Text>
        </View>
        <View style={styles.featureContainers}>
          <Image
            source={AppImage.Seat}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontexts}>{car.seats} s</Text>
        </View>
      </View>
      <Text style={styles.carPrices}>{car.price}</Text>

      <TouchableOpacity
        style={styles.mores}
        onPress={() => navigation.navigate('CarDetails')}>
        <Text style={styles.moreTexts}>More Details</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.enquireButtons}
        onPress={() => navigation.navigate('QuotationRequest')}>
        <Text style={styles.enquireTexts}>Enquire Now</Text>
        <Image
          source={AppImage.threerightarrow}
          style={{
            width: 24,
            height: 12,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
        <Image
          source={AppImage.rightarrowwhiteback}
          style={{
            width: 30,
            height: 20,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
      </TouchableOpacity>
    </View>
  );

  const renderLogoItem = ({item}) => (
    <View style={styles.carCard}>
      {/* <Text style={styles.carName}>{item.name}</Text> */}
      <Image source={item.image} style={styles.carImage} />
      <Text
        style={{
          color: '#212529',
          fontSize: 12,
          fontFamily: AppFonts.MontserratSemiBold,
          textAlign: 'center',
          marginTop: 10,
        }}>
        Suzuki Baleno - Flexi Deals
      </Text>
      <View style={styles.carInfo}>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Auto}
            style={{width: 26, height: 24, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>{item.transmission}</Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.petrol}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>Petrol</Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Door}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}> 4Doors</Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Seat}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>{item.seats} s</Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Ac}
            style={{width: 34, height: 24, resizeMode: 'contain'}}
          />
          <Text style={[styles.featureIcontext]}>
            {item.ac ? 'AC' : 'No AC'}
          </Text>
        </View>
      </View>
      <View style={[styles.carInfo, {alignItems: 'center'}]}>
        <View style={styles.featureContainer}>
          <Text
            style={{
              color: '#1F366C',
              fontSize: 12,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            Month
          </Text>
          <Text
            style={{
              color: '#212529',
              fontSize: 12,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            AED 1550
          </Text>
        </View>
        <View
          style={{
            borderLeftColor: '#E7E7E9',
            borderLeftWidth: 0.75,
            height: 14,
          }}
        />
        <View style={styles.featureContainer}>
          <Text
            style={{
              color: '#1F366C',
              fontSize: 12,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            Week
          </Text>
          <Text
            style={{
              color: '#212529',
              fontSize: 12,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            AED 650
          </Text>
        </View>
        <View
          style={{
            borderLeftColor: '#E7E7E9',
            borderLeftWidth: 0.75,
            height: 14,
          }}
        />
        <View style={styles.featureContainer}>
          <Text
            style={{
              color: '#1F366C',
              fontSize: 12,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            Daily
          </Text>
          <Text
            style={{
              color: '#212529',
              fontSize: 12,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            AED 200
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.enquireButton, {alignSelf: 'center'}]}
        onPress={() => navigation.navigate('QuotationRequest')}>
        <Text style={styles.enquireText}>Rent Now</Text>
        <Image
          source={AppImage.threerightarrow}
          style={{
            width: 24,
            height: 12,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
        <Image
          source={AppImage.rightarrowwhiteback}
          style={{
            width: 30,
            height: 20,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
      </TouchableOpacity>
    </View>
  );

  const renderLocation = ({item}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('EmiratesweserveDetails')}
      activeOpacity={1}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',

          borderRadius: 12,
          marginLeft: 8,
          marginTop: 12,
          borderWidth: 1,
          borderColor: AppColors.Line,
          justifyContent: 'space-between',
          alignItems: 'center',

          width: ViewAll ? '96%' : width * 0.45,
          paddingHorizontal: 10,
        },
      ]}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Image
          source={AppImage.PinkLocation}
          style={{width: 12, height: 18, resizeMode: 'contain'}}
        />
        <View style={{}}>
          <Text
            style={[
              styles.titlelogo,
              {width: ViewAll ? width * 0.6 : width * 0.2, marginLeft: 10},
            ]}>
            {item.title}
          </Text>
        </View>
      </View>

      <View style={{marginVertical: 5}}>
        <Image
          source={AppImage.LocationPath}
          style={{width: 40, height: 39, resizeMode: 'contain'}}
        />
      </View>
    </TouchableOpacity>
  );
  const scrollRef = useRef();
  const onPressTouch = () => {
    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };
  useEffect(() => {
    navigation?.addListener('focus', () => {
      // alert('')
      onPressTouch();
    });
  }, []);

  const cars = [
    {
      id: '1',
      name: 'Mitsubishi Attrage',
      price: '2100 / Month (VAT Excl)',
      image: AppImage.Blog1,
      ac: true,
      transmission: 'Auto',
      seats: 5,
    },
    {
      id: '2',
      name: 'Toyota Fortuner',
      price: '2500 / Month (VAT Excl)',
      image: AppImage.Blog2,
      ac: true,
      transmission: 'Auto',
      seats: 7,
    },
    {
      id: '2',
      name: 'Toyota Fortuner',
      price: '2500 / Month (VAT Excl)',
      image: AppImage.CarImagetwo,
      ac: true,
      transmission: 'Auto',
      seats: 7,
    },
    // Add more car objects as needed
  ];
  const carst = [
    {
      id: '1',
      name: 'Mitsubishi Attrage',
      price: '2100 / Month (VAT Excl)',
      image: AppImage.Car1,
      ac: true,
      transmission: 'Auto',
      seats: 5,
    },
    {
      id: '2',
      name: 'Toyota Fortuner',
      price: '2500 / Month (VAT Excl)',
      image: AppImage.CarImagetwo,
      ac: true,
      transmission: 'Auto',
      seats: 7,
    },
    {
      id: '2',
      name: 'Toyota Fortuner',
      price: '2500 / Month (VAT Excl)',
      image: AppImage.CarImagetwo,
      ac: true,
      transmission: 'Auto',
      seats: 7,
    },
    // Add more car objects as needed
  ];
  const CarItem = ({car}) => (
    <View style={styles.carCard}>
      <Image source={car.image} style={styles.carImage} />
      <View style={{marginTop: 6}}>
        <Text style={styles.Icontext}>12.01.2024</Text>

        <Text style={styles.carPrice}>
          Electrifying Travel: The UAE's Shift to Sustainable Rental Cars
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.more, {alignSelf: 'center'}]}
        onPress={() => navigation.navigate('DetailedBlog')}>
        <Text style={styles.moreText}> View More Details</Text>
      </TouchableOpacity>
    </View>
  );
  return (
    <SafeAreaView style={styles.container}>
      {/* <EditableDropdownExample/> */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Image source={AppImage.Burger} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>

      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        <CarouselCar />
        <Text style={styles.headerText}>Book your dream car now!</Text>

        <View style={styles.tabContainert}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              selectedTab === 'Daily Rental' && styles.activeTab,
            ]}
            onPress={() => setSelectedTab('Daily Rental')}>
            <Text
              style={[
                styles.tabText,
                selectedTab === 'Daily Rental' && styles.activeTabText,
              ]}>
              Daily Rental
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              selectedTab === 'Monthly Subscription' && styles.activeTab,
            ]}
            onPress={() => setSelectedTab('Monthly Subscription')}>
            <Text
              style={[
                styles.tabText,
                selectedTab === 'Monthly Subscription' && styles.activeTabText,
              ]}>
              Monthly Subscription
            </Text>
          </TouchableOpacity>
        </View>

        {renderTabContent()}
        {/* ///////////////////////////////////// */}
        <View
          style={{
            backgroundColor: AppColors.offwhite,
            borderTopRightRadius: 35,
            borderTopLeftRadius: 35,
            paddingTop: 20,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
              marginTop: 10,
            }}>
            <Text style={styles.heading}>Explore our fleet</Text>

            <TouchableOpacity onPress={() => navigation.navigate('FaqScreen')}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={carst}
            renderItem={renderLogoItem}
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            horizontal
            contentContainerStyle={{alignItems: 'center'}}
          />

          {/* <View style={{backgroundColor:AppColors.offwhite, borderTopRightRadius: 35, borderTopLeftRadius: 35,paddingTop:20}}> */}
          <View style={{margin: 11}}>
            <Text style={styles.heading}>Why Autostrad?</Text>
          </View>

          <FlatList
            data={[1, 2, 3, 4]}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            renderItem={({item}) => {
              return (
                <View
                  style={{
                    width: width * 0.77,
                    backgroundColor: 'white',
                    marginLeft: 10,
                    paddingVertical: 10,
                    height: 80,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: AppColors.Line,
                  }}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    {/* Black Circle */}
                    <View
                      style={{
                        height: 42,
                        width: 42,
                        backgroundColor: '#F5F6F7',
                        borderWidth: 1,
                        borderColor: AppColors.Line,
                        borderRadius: 21,
                        marginLeft: 10,
                      }}
                    />

                    {/* Text next to the circle */}
                    <View style={{margin: 10, width: '80%'}}>
                      <Text style={styles.normaltext}>
                        Experience world-class safety with our unique 4 Point
                        Safety program
                      </Text>
                    </View>
                  </View>
                </View>
              );
            }}
          />
          {/* Our Fleet */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
              marginTop: 10,
            }}>
            <Text style={styles.heading}>Our Fleet</Text>

            <TouchableOpacity onPress={() => navigation.navigate('CarListing')}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={Carvalue}
            renderItem={({item}) => <Car car={item} />}
            // renderItem={CarItem}
            keyExtractor={item => item.id}
            style={styles.flatList}
            showsHorizontalScrollIndicator={false}
          />

          {/* Special Offers and View All in the same line */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
              marginTop: 10,
            }}>
            <Text style={styles.heading}>Special Offers</Text>

            <TouchableOpacity onPress={() => navigation.navigate('Offers')}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>
          {/* Render FlatList for dynamic cards */}
          <FlatList
            data={data}
            renderItem={renderCardItem}
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            horizontal
            contentContainerStyle={{alignItems: 'center'}}
          />
          <View style={{marginTop: 3, marginLeft: 9}}>
            <Text style={styles.heading}>Find Your Perfect Ride</Text>
          </View>
          <FlatList
            data={Ride}
            renderItem={renderRideItem}
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            horizontal
            contentContainerStyle={{alignItems: 'center'}}
          />

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
              marginTop: 10,
            }}>
            <Text style={styles.heading}>Emirates We Serve</Text>

            <TouchableOpacity onPress={() => setViewAll(!ViewAll)}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                {!ViewAll ? 'View All' : 'close'}
              </Text>
            </TouchableOpacity>
          </View>
          {ViewAll ? (
            <FlatList
              data={Locationdata}
              renderItem={renderLocation}
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.id}
              contentContainerStyle={{alignItems: 'center'}}
            />
          ) : (
            <FlatList
              data={Locationdata}
              renderItem={renderLocation}
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.id}
              horizontal
              contentContainerStyle={{alignItems: 'center'}}
            />
          )}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
              marginTop: 10,
            }}>
            <Text style={styles.heading}>Blogs</Text>

            <TouchableOpacity onPress={() => navigation.navigate('AllBlogs')}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={cars}
            renderItem={({item}) => <CarItem car={item} />}
            keyExtractor={item => item.id}
            style={styles.flatList}
            showsHorizontalScrollIndicator={false}
            ListFooterComponent={() => <View style={{padding: 5}} />}
            // ListHeaderComponent={()=><View style={{paddingLeft:10}}></View>}
            // ListFooterComponent={()=><View style={{paddingRight:10}}></View>}
          />

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
            }}>
            <Text style={styles.heading}>FAQs</Text>
            {/* <View>
      <Text style={{borderBottomWidth: 1, borderBottomColor:AppColors.blue, fontSize: 14,color:AppColors.blue,fontWeight:600}}>View All</Text>
    </View> */}
            <TouchableOpacity onPress={() => navigation.navigate('FaqScreen')}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contentContainer}>
            <FaqScreen />
          </View>
          <NewsletterSubscription />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    // paddingHorizontal: 20,
    paddingTop: 20,
  },
  LogoContainer: {
    width: width * 0.25,
    height: height * 0.15,
    backgroundColor: 'white',
    padding: 10,
    //  marginBottom: 10,  // Add spacing between cards
    borderRadius: 12,
    marginLeft: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: AppColors.Line,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoimage: {
    height: 75,
    width: 75,
    resizeMode: 'contain',
  },
  titlelogo: {
    color: '#0D0D0D',
    fontSize: 14,
    fontWeight: '500',
  },
  textlogo: {
    color: '#1B3D6B',
    fontSize: 12,
    fontWeight: '800',
  },
  contentContainer: {
    marginTop: 11,
    // marginRight:10,
    marginHorizontal: 8,
    marginBottom: 5,
    backgroundColor: 'white',
    borderRadius: 12,
    borderColor: '#E7E7E9',
    borderWidth: 1,
    elevation: 1,
  },
  heading: {
    fontFamily: AppFonts.RubikBold,

    fontSize: 16,
    color: '#1B3D6B',
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between', // Evenly distribute space between elements
    height: 56, // Height of the header
    backgroundColor: '#fff', // Background color of the header
  },
  icon: {
    width: 28,
    height: 24,
    resizeMode: 'contain',
  },
  iconm: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  headerText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikBold,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.Blue,
  },
  tabContainer: {
    flexDirection: 'row',

    marginBottom: 16,
    backgroundColor: AppColors.Blue,
    borderRadius: 50,
    height: 40,
    alignItems: 'center',
  },
  tabContainert: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: AppColors.Blue,
    borderRadius: 50,
    height: 40,
    alignItems: 'center',
  },
  tabButtont: {
    flex: 1,
    margin: 10,

    alignItems: 'center',
    borderRadius: 25,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  tabButton: {
    flex: 1,
    margin: 10,

    alignItems: 'center',
    borderRadius: 25,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: AppColors.white,
    height: 30,
  },
  tabText: {
    color: AppColors.white,
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  activeTabText: {
    color: AppColors.Tab,
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  inputContainer: {
    marginBottom: 5,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  inputContainerCoupen: {
    marginBottom: 5,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal: 20,
    height: 34,
  },
  label: {
    fontSize: 10,
    color: AppColors.Blue,
    fontFamily: AppFonts.RubikRegular,
    paddingLeft: 3,
  },
  input: {
    color: AppColors.Tab,

    fontSize: 12,
    fontFamily: AppFonts.RubikSemiBold,
    paddingVertical: 10,
  },
  inputCoupen: {
    color: AppColors.Tab,

    fontSize: 12,
    fontFamily: AppFonts.RubikSemiBold,
    paddingVertical: 5,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateTimeInputContainer: {
    flex: 1,
    marginRight: 8,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  dateTimeInputContainerr: {
    flex: 1,

    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    marginHorizontal: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: AppColors.lightblue,
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 50,
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  subheader: {
    fontSize: 12,
    fontFamily: AppFonts.RubikSemiBold,
    color: AppColors.Tab,
    alignSelf: 'center',
    marginBottom: 5,
  },

  containerr: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  toggleContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#003366', // Border color to match active state
    borderRadius: 25,
    overflow: 'hidden',
    width: '50%', // Adjust width as needed
    backgroundColor: '#003366',
    padding: 3,
    height: 30,
    // Background color for the entire toggle
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#003366', // Default background color (same as container)
  },
  activeButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    // Active button background color
  },
  toggleText: {
    fontSize: 10,
    color: '#fff', // Default text color (white)
    fontFamily: AppFonts.RubikBold,
  },
  activeText: {
    color: AppColors.Blue,
    fontSize: 10,
    fontFamily: AppFonts.RubikBold,
  },
  OffersContainer: {
    // width: '90%',
    // width: width*0.88,
    width: 347,
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10, // Add spacing between cards
    borderRadius: 12,
    marginLeft: 10,
    marginTop: 10,
    // marginRight:5
    borderWidth: 1,
    borderColor: AppColors.Line,
  },
  carimage: {
    height: 165,

    width: 327,
    // width: width*0.83,
    // width: 327,
    borderRadius: 12,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  title: {
    fontFamily: AppFonts.MontserratRegular,
    fontSize: 12,
    fontWeight: '700',
    color: '#212529',
  },

  Text: {
    fontSize: 12,
    color: AppColors.Tab,
    fontWeight: '600',
    fontFamily: AppFonts.MontserratRegular,
  },
  buttonContainer: {
    alignItems: 'center', // Center horizontally
    justifyContent: 'center', // Center vertically
    marginTop: 10,
  },
  enquireButton: {
    backgroundColor: '#1F366C',
    height: 35,
    width: width * 0.55,
    borderRadius: 50,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: 'row',
  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  more: {
    backgroundColor: '#349FD8',
    borderRadius: 50,
    marginTop: 10,
    height: 35,
    width: width * 0.55, // Set the same width as 'Enquire Now'
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
    fontWeight: '700',
  },
  arrowImages: {
    width: 25,
    height: 12,
    resizeMode: 'contain',
    marginLeft: 20,
  },
  arrowImage: {
    width: 36,
    height: 20,
    resizeMode: 'contain',
    marginLeft: 20,
  },
  RideContainer: {
    width: width * 0.77,
    // height:height*0.50,
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10, // Add spacing between cards
    borderRadius: 12,
    marginLeft: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: AppColors.Line,
  },
  dailycomute: {
    height: 159,
    // width:284,
    width: width * 0.73,
    borderRadius: 12,
    alignSelf: 'center',
  },
  enquireButtonn: {
    backgroundColor: '#1F366C',
    height: 35,
    width: width * 0.55,
    borderRadius: 50,
    // marginTop: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: 'row',
  },
  enquireTextt: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },

  normaltext: {
    colour: '#000000',
    fontWeight: '600',
    fontSize: 12,
  },
  carCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 5,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 10,
    width: width * 0.8,

    marginLeft: 10,

    marginVertical: 10,
  },
  carImage: {
    width: '100%',
    height: 184,
    resizeMode: 'stretch',
    borderRadius: 12,
  },
  carName: {
    fontSize: 16,
    fontFamily: AppFonts.RubikSemiBold,
    marginVertical: 5,
    color: '#1B3D6B',
    textAlign: 'center',
  },
  carPrice: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikSemiBold,
    marginTop: 3,
    marginLeft: 15,
    marginRight: 10,
  },
  carInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignSelf: 'center',
  },
  featureContainer: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  featureIcon: {
    width: 30,
    height: 30,
    marginBottom: 5,
  },
  /////
  carCards: {
    backgroundColor: 'White',
    borderRadius: 12,
    paddingLeft: 7,
    paddingRight: 7,
    paddingBottom: 7,
    marginHorizontal: 5,
    width: width * 0.8,
    marginTop: 11,
    // shadowColor: '#000',
    // shadowOpacity: 0.1,
    // shadowOffset: { width: 0, height: 2 },
    // shadowRadius: 8,
    // elevation: 5,
    // marginBottom:10,
    borderWidth: 1,
    borderColor: AppColors.Line,
    //  justifyContent:'center',
    alignItems: 'center',
    // marginHorizontal:20
    // marginVertical:10
    marginLeft: 10,
  },
  carImages: {
    width: '100%',
    height: 184,
    resizeMode: 'contain',
    //  alignSelf:'center'
  },
  carNames: {
    fontSize: 16,
    fontFamily: AppFonts.RubikSemiBold,
    marginVertical: 5,
    color: '#1B3D6B',
    textAlign: 'center',
  },
  carPrices: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikSemiBold,
    marginTop: 3,
    marginLeft: 9,
    marginRight: 10,
  },
  carInfos: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignSelf: 'center',
  },
  featureContainers: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  featureIcons: {
    width: 30,
    height: 30,
    marginBottom: 5,
  },
  enquireButtons: {
    backgroundColor: '#1F366C',
    height: 30,
    borderRadius: 50,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
  },
  enquireTexts: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  mores: {
    backgroundColor: '#349FD8',
    borderRadius: 50,
    marginTop: 10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '70%',
    alignSelf: 'center',
  },
  moreTexts: {
    color: AppColors.white,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  featureIcontexts: {
    color: AppColors.Tab,
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
    marginTop: 5,
    marginLeft: 9,
  },
  Icontext: {
    color: '#212529',
    fontSize: 12,
    fontWeight: '500',
  },
  carPrice: {
    color: '#212529',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default CarBookingScreen;
