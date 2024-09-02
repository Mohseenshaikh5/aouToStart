import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppColors from '../../../Constant/AppColors'
import BottomTab from '../../../Components/BottomTab'
import BackButton from '../../../Components/BackButton'

const BillingAddress = ({navigation}) => {
  return (
    <View style={styles.container}>
            <BackButton navigation={navigation} />
            <ScrollView>
            <View style={[styles.outerContainer,{paddingBottom:100}]}>
      {/* <View style={styles.outerContainer}> */}
        <View style={styles.innerContainer}>
          <View style={styles.heading}>
            <Text style={styles.headingtext}>Billing Address</Text>
          </View>

          <View style={{ marginTop:5, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
            <View style={{ margin: 5 }}>
              <Text style={styles.subheading}>House Number/Building Number*</Text>

            </View>
               <TextInput
                   style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
                   placeholder='House Number/Building Number'
                placeholderTextColor={AppColors.gray}
              />
          </View>
          <View style={{ marginTop:5, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
            <View style={{ margin: 5 }}>
              <Text style={styles.subheading}>Street Name/Area</Text>

            </View>
              <TextInput
                   style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
                   placeholder='Street Name/Area'
                placeholderTextColor={AppColors.gray}
              />
            
          </View>
          <View style={{ marginTop:5, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10}}>

            <View style={{ margin: 5 }}>
              <Text style={styles.subheading}>Country*</Text>
            </View>
            {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20,borderWidth:1,borderColor:AppColors.blue }}> */}
            

              <TextInput
                 style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
                placeholder='Country'
                placeholderTextColor={AppColors.gray}
              />
            
          </View>
          <View style={{ marginTop:5, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
          
            <View style={{ margin: 5 }}>
            <Text style={styles.subheading}>State*</Text>
            </View>
            {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}> */}
              <TextInput
                   style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
                   placeholder='State'
                placeholderTextColor={AppColors.gray}
              />
          </View>
          <View style={{ marginTop:5, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
          
            <View style={{ margin: 5 }}>
            <Text style={styles.subheading}>Town/City</Text>
            </View>
            {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}> */}
              <TextInput
                   style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
                   placeholder='Town/City'
                placeholderTextColor={AppColors.gray}
              />
          </View>
          <View style={{ marginTop:5, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
          
            <View style={{ margin: 5 }}>
            <Text style={styles.subheading}>Zip/Postal code</Text>
            </View>
            {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}> */}
              <TextInput
                   style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
                   placeholder='Zip/Postal code'
                placeholderTextColor={AppColors.gray}
              />
          </View>
          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditBilling')}> 
            <View style={styles.loginButtonContent}>
              <Text style={styles.loginButtonText}>Edit Profile</Text>
            </View>
          </TouchableOpacity>
</View>
</View>
</ScrollView>
<BottomTab/>
</View>


    
  )
}

export default BillingAddress

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.offwhite,
      },
      outerContainer: {
        //  backgroundColor: AppColors.offwhite,
        // justifyContent: 'center',
         alignItems: 'center',
      },
       innerContainer: {
        // height: '84%',
        width: '91%',
        // backgroundColor: AppColors.shineblue,
        // borderRadius: 20,
        alignItems: 'center',
        marginTop:10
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
        color: AppColors.blue,
      },
      heading: {
        marginTop: 20
      },
      loginButton: {
        width: '50%',
        alignSelf: 'center',
        marginVertical:25
      },
      loginButtonContent: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 30,
        borderRadius: 20,
        backgroundColor: AppColors.lightblue,
        width: 162,
      },
      loginButtonText: {
        color: AppColors.white,
        fontSize: 12,
        fontWeight: '600',
      },
      subheading:{
        color: AppColors.blue,
         fontWeight: '500', 
         fontSize: 10 

      },
      // inputContainer:{
      //   width: '100%',
      //    backgroundColor: AppColors.white,
      //     borderRadius: 20,
      //     borderWidth:1,
      //     borderColor:AppColors.blue
      // }
})
// import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
// import React from 'react'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import AppColors from '../../../Constant/AppColors'
// import BottomTab from '../../../Components/BottomTab'
// import BackButton from '../../../Components/BackButton'
// import AppImage from '../../../Constant/AppImage'

// const BillingAddress = ({navigation}) => {
//   return (
//     <View style={styles.container}>
//             <BackButton navigation={navigation} />
//             <ScrollView>
//             <View style={[styles.outerContainer,{paddingBottom:100}]}>
//       {/* <View style={styles.outerContainer}> */}
//         <View style={styles.innerContainer}>
//           <View style={styles.heading}>
//             <Text style={styles.headingtext}>Billing Address</Text>
//           </View>

//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//             <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>House Number/Building Number*</Text>

//             </View>
//                <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='House Number/Building Number'
//                 placeholderTextColor={AppColors.gray}
//               />
//           </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
//             <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>Street Name/Area</Text>

//             </View>
//               <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='Street Name/Area'
//                 placeholderTextColor={AppColors.gray}
//               />
            
//           </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10}}>

//             <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>Country*</Text>
//             </View>
//             {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20,borderWidth:1,borderColor:AppColors.blue }}> */}
            
//                           {/* <View style={{flexDirection:'row'}}> */}

//               <TextInput
//                  style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                 placeholder='Country'
//                 placeholderTextColor={AppColors.gray}
//               />
//               {/* </View> */}
//                {/* <View> */}
//             <Image
// source={AppImage.upcarret}
// style={{width:8,height:4,resizeMode:'contain'}}
// />
//  {/* </View>         */}
//  </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
          
//             <View style={{ margin: 5 }}>
//             <Text style={styles.subheading}>State*</Text>
//             </View>
//             {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}> */}
//               <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='State'
//                 placeholderTextColor={AppColors.gray}
//               />
//           </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
          
//             <View style={{ margin: 5 }}>
//             <Text style={styles.subheading}>Town/City</Text>
//             </View>
//             {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}> */}
//               <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='Town/City'
//                 placeholderTextColor={AppColors.gray}
//               />
//           </View>
//           <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 }}>
          
//             <View style={{ margin: 5 }}>
//             <Text style={styles.subheading}>Zip/Postal code</Text>
//             </View>
//             {/* <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}> */}
//               <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='Zip/Postal code'
//                 placeholderTextColor={AppColors.gray}
//               />
//           </View>
//           <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditBilling')}> 
//             <View style={styles.loginButtonContent}>
//               <Text style={styles.loginButtonText}>Edit Profile</Text>
//             </View>
//           </TouchableOpacity>
// </View>
// </View>
// </ScrollView>
// <BottomTab/>
// </View>


    
//   )
// }

// export default BillingAddress

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: AppColors.offwhite,
//       },
//       outerContainer: {
//         //  backgroundColor: AppColors.offwhite,
//         // justifyContent: 'center',
//          alignItems: 'center',
//       },
//        innerContainer: {
//         // height: '84%',
//         width: '91%',
//         // backgroundColor: AppColors.shineblue,
//         // borderRadius: 20,
//         alignItems: 'center',
//         marginTop:10
//       },
//       input: {
//         height: 35,
//         padding: 10,
//         backgroundColor: AppColors.white,
//         borderRadius: 20,
//       },
//       headingtext: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: AppColors.blue,
//       },
//       heading: {
//         marginTop: 20
//       },
//       loginButton: {
//         width: '50%',
//         alignSelf: 'center',
//         marginVertical:25
//       },
//       loginButtonContent: {
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: 30,
//         borderRadius: 20,
//         backgroundColor: AppColors.lightblue,
//         width: 162,
//       },
//       loginButtonText: {
//         color: AppColors.white,
//         fontSize: 12,
//         fontWeight: '600',
//       },
//       subheading:{
//         color: AppColors.blue,
//          fontWeight: '500', 
//          fontSize: 10 

//       },
//       // inputContainer:{
//       //   width: '100%',
//       //    backgroundColor: AppColors.white,
//       //     borderRadius: 20,
//       //     borderWidth:1,
//       //     borderColor:AppColors.blue
//       // }
// })
//important real code 
//  import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
// // import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import AppColors from '../../../Constant/AppColors'
// import BottomTab from '../../../Components/BottomTab'
// import BackButton from '../../../Components/BackButton'
// import AppImage from '../../../Constant/AppImage'
// import DropDown from './DropDown'
// import { useState } from 'react'

// //  const countries = ['India', 'Pakistan', 'USA'];
// //  const states = ['Maharashtra', 'UP', 'MP', 'Telangana', 'Rajasthan'];
// // const cities = ['Aurangabad', 'Mehkar', 'Akola', 'Mumbai', 'Jalna'];

// // const [isCountryDropdownVisible, setCountryDropdownVisible] = useState(false);
// // const [selectedCountry, setSelectedCountry] = useState('Country');


// // const [isStateDropdownVisible, setStateDropdownVisible] = useState(false);
// // const [selectedState, setSelectedState] = useState('State');


// // const [isCityDropdownVisible, setCityDropdownVisible] = useState(false);
// // const [selectedCity, setSelectedCity] = useState('City');

// // const toggleCountryDropdown = () => {
// //   setCountryDropdownVisible(!isCountryDropdownVisible);
// // };


// // const selectCountry = (country) => {
// //   setSelectedCountry(country);
// //   setCountryDropdownVisible(false);
// // };


// // const navigation = useNavigation();

// const BillingAddress = ({navigation}) => {
//   const [DropDownCity, setDropDownCity] = useState(null);
//   const [DropDownCityItem, setDropDownCityItems] = useState([
//       {label: 'Pune', value: 'Pune'},
//       {label: 'Beed', value: 'Beed'},
//       {label: 'Aurangabad', value: 'Aurangabad'},
//   ])
//   const [DropDownCountry, setDropDownCountry] = useState(null);
//   const [DropDownCountryItem, setDropDownCountryItems] = useState([
//       {label: 'India', value: 'India'},
//       {label: 'Pakistan', value: 'Pakistan'},
//       {label: 'Arab', value: 'Arab'},
//   ])
//   const [DropDownState, setDropDownState] = useState(null);
//   const [DropDownStateItem, setDropDownStateItems] = useState([
//       {label: 'Maharashtra', value: 'Maharashtra'},
//       {label: 'UP', value: 'UP'},
//       {label: 'MP', value: 'MP'},
//   ]);

  
 
//   return (
//     <View style={styles.container}>
//       <BackButton navigation={navigation} />
//       <ScrollView>
//         <View style={[styles.outerContainer, {paddingBottom: 100}]}>
//           <View style={styles.innerContainer}>
//             <View style={styles.heading}>
//               <Text style={styles.headingtext}>Billing Address</Text>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>House Number/Building Number*</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder='House Number/Building Number'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Street Name/Area</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Street Name/Area'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
           

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Country*</Text>
//               <View style={styles.countryField}>
//                 <TextInput
//                   style={styles.countryInput}
//                   placeholder='Country'
//                   placeholderTextColor={AppColors.gray}
//                 />
//                 <Image
//                   source={AppImage.upcarret}
//                   style={styles.caretImage}
//                 />
//               </View>
//             </View>
//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>State*</Text>
//               <View style={styles.countryField}>
//                 <TextInput
//                   style={styles.countryInput}
//                   placeholder='State'
//                   placeholderTextColor={AppColors.gray}
//                 />
//                 <Image
//                   source={AppImage.upcarret}
//                   style={styles.caretImage}
//                 />
//               </View>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Town/City*</Text>
//               {/* <View style={styles.countryField}>
//                 <TextInput
//                   style={styles.countryInput}
//                   placeholder='Town/City'
//                   placeholderTextColor={AppColors.gray}
//                 />
//                 <Image
//                   source={AppImage.upcarret}
//                   style={styles.caretImage}
//                 />
//               </View> */}
//             </View>
//             {/* <DropDown DropDownvalue={DropDownCountry}  setDropDownValue={setDropDownCountry} DropDownitems={DropDownCountryItem} placeholder={"Select Country..."}/>  */}
//             <View style={{zIndex:999,width:'100%'
   
//     }}>
//             <DropDown DropDownvalue={DropDownCity}  setDropDownValue={setDropDownCity} DropDownitems={DropDownCityItem} placeholder={"Select City..."}/>
//             </View>
            
//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Zip/Postal code</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Zip/Postal code'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
//             {/* const [DropDownCity, setDropDownCity] = useState(null);
//   const [DropDownCityItem, setDropDownCityItems] = useState([
//       {label: 'Pune', value: 'Pune'},
//       {label: 'Beed', value: 'Beed'},
//       {lab */}
//       {/* <View style={{zIndex:999,width:'91%'}}>
//             <DropDown DropDownvalue={DropDownCity}  setDropDownValue={setDropDownCity} DropDownitems={DropDownCityItem} placeholder={"Select City..."}/>
//             </View> */}
//             <View style={{zIndex:998,width:'91%'}} >
//             <DropDown DropDownvalue={DropDownState}  setDropDownValue={setDropDownState} DropDownitems={DropDownStateItem} placeholder={"Select State..."}/>
//             </View>
//             <View style={{zIndex:997,width:'91%'}} >
//             <DropDown DropDownvalue={DropDownCountry}  setDropDownValue={setDropDownCountry} DropDownitems={DropDownCountryItem} placeholder={"Select Country..."}/>
//             </View>
//             <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditBilling')}> 
//               <View style={styles.loginButtonContent}>
//                 <Text style={styles.loginButtonText}>Edit Profile</Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ScrollView>
//       <BottomTab/>
//     </View>
//   )
// }

// export default BillingAddress

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: AppColors.offwhite,
//   },
//   outerContainer: {
//     alignItems: 'center',
//   },
//   innerContainer: {
//     width: '91%',
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   headingtext: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: AppColors.blue,
//   },
//   heading: {
//     marginTop: 20,
//   },
//   inputContainer: {
//     marginTop: 10,
//     width: '100%',
//      paddingHorizontal: 10,
//   },
//   input: {
//     height: 35,
//     padding: 10,
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//   },
//   countryField: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: AppColors.blue,
//     borderRadius: 20,
//     backgroundColor: AppColors.white,
//     paddingRight: 10,
//     height: 35,
//   },
//   countryInput: {
//     flex: 1,
//     padding: 9,
//     color: AppColors.black,
//   },
//   caretImage: {
//     width: 8,
//     height: 4,
//     resizeMode: 'contain',
//   },
//   loginButton: {
//     width: '50%',
//     alignSelf: 'center',
//     marginVertical: 25,
//   },
//   loginButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     borderRadius: 20,
//     backgroundColor: AppColors.lightblue,
//     width: 162,
//   },
//   loginButtonText: {
//     color: AppColors.white,
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   subheading: {
//     color: AppColors.blue,
//     fontWeight: '500',
//     fontSize: 10,
//     marginBottom: 5,
//   },
// })
// import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, FlatList } from 'react-native';
// import React, { useState } from 'react';
// import AppColors from '../../../Constant/AppColors';
// import BottomTab from '../../../Components/BottomTab';
// import BackButton from '../../../Components/BackButton';
// import AppImage from '../../../Constant/AppImage';
// import DropDown from './DropDown';

// const countries = ['India', 'Pakistan', 'USA'];
// const states = ['Maharashtra', 'UP', 'MP', 'Telangana', 'Rajasthan'];
// const cities = ['Aurangabad', 'Mehkar', 'khamgaon','Akola', 'Mumbai', 'Jalna'];

// const BillingAddress = ({ navigation }) => {
//   const [isCountryDropdownVisible, setCountryDropdownVisible] = useState(false);
//   const [selectedCountry, setSelectedCountry] = useState('Country');

//   const [isStateDropdownVisible, setStateDropdownVisible] = useState(false);
//   const [selectedState, setSelectedState] = useState('State');

//   const [isCityDropdownVisible, setCityDropdownVisible] = useState(false);
//   const [selectedCity, setSelectedCity] = useState('City');

//   const toggleCountryDropdown = () => {
//     setCountryDropdownVisible(!isCountryDropdownVisible);
//   };

//   const selectCountry = (country) => {
//     setSelectedCountry(country);
//     setCountryDropdownVisible(false);
//   };

//   const toggleStateDropdown = () => {
//     setStateDropdownVisible(!isStateDropdownVisible);
//   };

//   const selectState = (state) => {
//     setSelectedState(state);
//     setStateDropdownVisible(false);
//   };

//   const toggleCityDropdown = () => {
//     setCityDropdownVisible(!isCityDropdownVisible);
//   };

//   const selectCity = (city) => {
//     setSelectedCity(city);
//     setCityDropdownVisible(false);
//   };

//   return (
//     <View style={styles.container}>
//       <BackButton navigation={navigation} />
//       <ScrollView>
//         <View style={[styles.outerContainer, { paddingBottom: 100 }]}>
//           <View style={styles.innerContainer}>
//             <View style={styles.heading}>
//               <Text style={styles.headingtext}>Billing Address</Text>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>House Number/Building Number*</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder='House Number/Building Number'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Street Name/Area</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Street Name/Area'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>

//             {/* Country Dropdown */}
//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Country*</Text>
//               <TouchableOpacity onPress={toggleCountryDropdown} style={styles.countryField}>
//                 <Text style={styles.countryInput}>{selectedCountry}</Text>
//                 <Image source={AppImage.upcarret} style={[styles.caretImage, { transform: [{ rotate: isCountryDropdownVisible ? '180deg' : '0deg' }] }]} />
//               </TouchableOpacity>
//               {isCountryDropdownVisible && (
//                 <FlatList
//                   data={countries}
//                   keyExtractor={(item) => item}
//                   style={styles.dropdown}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity onPress={() => selectCountry(item)} style={styles.dropdownItem}>
//                       <Text style={styles.dropdownText}>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                 />
//               )}
//             </View>

//             {/* State Dropdown */}
//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>State*</Text>
//               <TouchableOpacity onPress={toggleStateDropdown} style={styles.countryField}>
//                 <Text style={styles.countryInput}>{selectedState}</Text>
//                 <Image source={AppImage.upcarret} style={[styles.caretImage, { transform: [{ rotate: isStateDropdownVisible ? '180deg' : '0deg' }] }]} />
//               </TouchableOpacity>
//               {isStateDropdownVisible && (
//                 <FlatList
//                   data={states}
//                   keyExtractor={(item) => item}
//                   style={styles.dropdown}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity onPress={() => selectState(item)} style={styles.dropdownItem}>
//                       <Text style={styles.dropdownText}>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                 />
//               )}
//             </View>

//             {/* City Dropdown */}
//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Town/City*</Text>
//               <TouchableOpacity onPress={toggleCityDropdown} style={styles.countryField}>
//                 <Text style={styles.countryInput}>{selectedCity}</Text>
//                 <Image source={AppImage.upcarret} style={[styles.caretImage, { transform: [{ rotate: isCityDropdownVisible ? '180deg' : '0deg' }] }]} />
//               </TouchableOpacity>
//               {isCityDropdownVisible && (
//                 <FlatList
//                   data={cities}
//                   keyExtractor={(item) => item}
//                   style={styles.dropdown}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity onPress={() => selectCity(item)} style={styles.dropdownItem}>
//                       <Text style={styles.dropdownText}>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                 />
//               )}
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Zip/Postal code</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder='Zip/Postal code'
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>
//             <DropDown/>

//             <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditBilling')}>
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

// export default BillingAddress;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: AppColors.offwhite,
//   },
//   outerContainer: {
//     alignItems: 'center',
//   },
//   innerContainer: {
//     width: '91%',
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   headingtext: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: AppColors.blue,
//   },
//   heading: {
//     marginTop: 20,
//   },
//   inputContainer: {
//     marginTop: 10,
//     width: '100%',
//     paddingHorizontal: 10,
//   },
//   input: {
//     height: 35,
//     padding: 10,
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//   },
//   countryField: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: AppColors.blue,
//     borderRadius: 20,
//     backgroundColor: AppColors.white,
//     paddingRight: 10,
//     height: 35,
//     justifyContent: 'space-between',
//   },
//   countryInput: {
//     flex: 1,
//     padding: 9,
//     color: AppColors.black,
//   },
//   caretImage: {
//     width: 8,
//     height: 4,
//     resizeMode: 'contain',
//   },
//   dropdown: {
//     marginTop: 5,
//     backgroundColor: AppColors.white,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//     borderRadius: 10,
//   },
//   dropdownItem: {
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//   },
//   dropdownText: {
//     color: AppColors.black,
//   },
//   loginButton: {
//     width: '50%',
//     alignSelf: 'center',
//     marginVertical: 25,
//   },
//   loginButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     borderRadius: 20,
//     backgroundColor: AppColors.lightblue,
//     width: 162,
//   },
//   loginButtonText: {
//     color: AppColors.white,
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   subheading: {
//     color: AppColors.blue,
//     fontWeight: '500',
//     fontSize: 10,
//     marginBottom: 5,
//   },
// });
// 

// export default BillingAddress;
//////////////////////////////////////////
// import React, { useState } from 'react';
// import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import AppColors from '../../../Constant/AppColors';
// import BottomTab from '../../../Components/BottomTab';
// import BackButton from '../../../Components/BackButton';
// import DropDown from './DropDown';

// const BillingAddress = ({ navigation }) => {
//   const [DropDownCity, setDropDownCity] = useState(null);
//   const [DropDownCityItems] = useState([
//     { label: 'Pune', value: 'Pune' },
//     { label: 'Beed', value: 'Beed' },
//     { label: 'Aurangabad', value: 'Aurangabad' },
//   ]);

//   const [DropDownCountry, setDropDownCountry] = useState(null);
//   const [DropDownCountryItems] = useState([
//     { label: 'India', value: 'India' },
//     { label: 'Pakistan', value: 'Pakistan' },
//     { label: 'Arab', value: 'Arab' },
//   ]);

//   const [DropDownState, setDropDownState] = useState(null);
//   const [DropDownStateItems] = useState([
//     { label: 'Maharashtra', value: 'Maharashtra' },
//     { label: 'UP', value: 'UP' },
//     { label: 'MP', value: 'MP' },
//   ]);
//   return (
//     <View style={styles.container}>
//       <BackButton navigation={navigation} />
//       <ScrollView>
//         <View style={[styles.outerContainer, { paddingBottom: 100 }]}>
//           <View style={styles.innerContainer}>
//             <View style={styles.heading}>
//               <Text style={styles.headingtext}>Billing Address</Text>
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>House Number/Building Number*</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="House Number/Building Number"
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Street Name/Area</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Street Name/Area"
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Country*</Text>
             
//               <DropDown
//                 DropDownvalue={DropDownCountry}
//                 setDropDownValue={setDropDownCountry}
//                 DropDownitems={DropDownCountryItems}
//                 placeholder={"Select Country..."}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>State*</Text>
//               <DropDown
//                 DropDownvalue={DropDownState}
//                 setDropDownValue={setDropDownState}
//                 DropDownitems={DropDownStateItems}
//                 placeholder={"Select State..."}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Town/City*</Text>
//               <DropDown
//                 DropDownvalue={DropDownCity}
//                 setDropDownValue={setDropDownCity}
//                 DropDownitems={DropDownCityItems}
//                 placeholder={"Select City..."}
//               />
//             </View>

//             <View style={styles.inputContainer}>
//               <Text style={styles.subheading}>Zip/Postal code</Text>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Zip/Postal code"
//                 placeholderTextColor={AppColors.gray}
//               />
//             </View>

//             <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('EditBilling')}>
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

// export default BillingAddress;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: AppColors.offwhite,
//   },
//   outerContainer: {
//     alignItems: 'center',
//   },
//   innerContainer: {
//     width: '91%',
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   headingtext: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: AppColors.blue,
//   },
//   heading: {
//     marginTop: 20,
//   },
//   inputContainer: {
//     marginTop: 5,
//     width: '100%',
//     paddingHorizontal: 10,
//   },
//   input: {
//     height: 35,
//     padding: 10,
//     backgroundColor: AppColors.white,
//     borderRadius: 20,
//     borderColor: AppColors.blue,
//     borderWidth: 1,
//   },
//   loginButton: {
//     width: '50%',
//     alignSelf: 'center',
//     marginVertical: 25,
//   },
//   loginButtonContent: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 30,
//     borderRadius: 20,
//     backgroundColor: AppColors.lightblue,
//     width: 162,
//   },
//   loginButtonText: {
//     color: AppColors.white,
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   subheading: {
//     fontSize: 10,
//     fontWeight: '400',
//     marginBottom: 8,
//     color:AppColors.blue
//   },
// });
// ////////////////////////////////////////

  