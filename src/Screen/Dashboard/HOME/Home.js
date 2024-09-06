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
import React, {useState} from 'react';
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
const {width,height}=Dimensions?.get('window')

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
        <View style={{flex: 1,paddingHorizontal:20}}>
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
          <View style={[styles.containerr,{marginBottom:10}]}>
            <Text
              style={{
                color: AppColors.shineblue,
                fontFamily: AppFonts.RubikBold,
                fontSize: 10,
                width:"50%"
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
          <Dropp/>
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

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Find My Car</Text>
          </TouchableOpacity>
    

        </View>
      );
    } else if (selectedTab === 'Monthly Subscription') {
      return (
        <View style={{flex: 1,paddingHorizontal:20}}>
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
          <DropTwo/>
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
      <ScrollView showsVerticalScrollIndicator={false}>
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
      
{/* <View style={{backgroundColor: 'pink', borderTopRightRadius: 35, borderTopLeftRadius: 35,paddingTop:20}}> */}
  {/* <View style={{margin:11}}> */}
    {/* <Text style={styles.heading}>Why Autostrad?</Text> */}
  {/* </View> */}
  
  {/* <FlatList */}
  
  {/* data={[1,1]}  */}
  {/* horizontal={true} */}
  {/* renderItem={({item})=>{ */}
    {/* return( */}
      {/* <View style={{width: width*0.75, backgroundColor: 'white', marginLeft:10, paddingVertical: 10,height:80,borderRadius:12}}> */}
      {/* <View style={{flexDirection: 'row', alignItems: 'center'}}> */}
        
        {/* Black Circle */}
        {/* <View style={{height: 42, width: 42, backgroundColor: 'black', borderRadius:21, marginLeft:10}} /> */}
        
       
        {/* <View style={{margin:10,width:'80%'}}> */}
        {/* <Text style={{}}> */}
          {/* Experience world-class safety with our unique 4  */}
          {/* Point Safety program */}
        {/* </Text> */}
        {/* </View> */}
      {/* </View> */}
    {/* </View>  */}
    {/* ) */}
  {/* }} */}
  {/* /> */}
  {/* <View style={{margin:11}}> */}
    {/* <Text style={styles.heading}>Special Offers</Text> */}
  {/* </View> */}
  {/* <View> */}
    {/* <Text>View All</Text> */}
  {/* </View> */}
{/* </View> */}
<View style={{backgroundColor: 'pink', borderTopRightRadius: 35, borderTopLeftRadius: 35,paddingTop:20}}>
  <View style={{margin:11}}>
    <Text style={styles.heading}>Why Autostrad?</Text>
  </View>
  
  <FlatList
    data={[1, 1]} 
    horizontal={true}
    renderItem={({item}) => {
      return(
        <View style={{width: width*0.75, backgroundColor: 'white', marginLeft:10, paddingVertical: 10, height:80, borderRadius:12}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            
            {/* Black Circle */}
            <View style={{height: 42, width: 42, backgroundColor: 'black', borderRadius: 21, marginLeft: 10}} />
            
            {/* Text next to the circle */}
            <View style={{margin:10, width: '80%'}}>
              <Text>Experience world-class safety with our unique 4 Point Safety program</Text>
            </View>
          </View>
        </View>
      );
    }}
  />
  
  {/* Special Offers and View All in the same line */}
  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 11}}>
    <Text style={styles.heading}>Special Offers</Text>
    <View>
      <Text style={{borderBottomWidth: 1, borderBottomColor:AppColors.blue, fontSize: 16,color:AppColors.blue}}>View All</Text>
    </View>
  </View>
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
  heading:{
fontFamily:AppFonts.RubikBold,
fontWeight:'800',
fontSize:16,
color:'#1B3D6B'


  },
  headerContainer: {
    flexDirection: 'row',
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
    marginHorizontal:20,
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
    width: "50%", // Adjust width as needed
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
});

export default CarBookingScreen;
