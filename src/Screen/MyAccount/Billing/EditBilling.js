// import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
// import React from 'react'
// import AppColors from '../../../Constant/AppColors'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import BackButton from '../../../Components/BackButton'
// import BottomTab from '../../../Components/BottomTab'
// const EditBilling = ({navigation}) => {
//     return (
//       <View style={styles.container}>
//              <BackButton navigation={navigation} />

// <ScrollView>
//         <View style={[styles.outerContainer,{paddingBottom:100}]}>
//           <View style={styles.innerContainer}>
//             <View style={styles.heading}>
//               <Text style={styles.headingtext}> Edit Billing Adress</Text>
//             </View>

//             <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//             <View style={{ margin: 5 }}>
//             <Text style={styles.subheading}>House Number/Building Number*</Text>
//               </View>
//                 <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='House Number/Building Number'
//                   placeholderTextColor={AppColors.gray}
//                 />
//             </View>
//             <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//               <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>Street Name/Area</Text>
//               </View>
//                  <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='Street Name/Area'
//                   placeholderTextColor={AppColors.gray}
//                 />

//             </View>
//             <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//               <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>Country*</Text>
//               </View>
//                 <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='Country'
//                   placeholderTextColor={AppColors.gray}
//                 />

//             </View>
//             <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//               <View style={{ margin: 5 }}>
//                 <Text style={styles.subheading}>State</Text>

//               </View>

//                 <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='State'
//                   placeholderTextColor={AppColors.gray}
//                 />

//             </View>
//             <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//               <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>Town/City</Text>
//               </View>

//                  <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                    placeholder='Town/City'
//                   placeholderTextColor={AppColors.gray}
//                 />

//             </View>
//             <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
//               <View style={{ margin: 5 }}>
//               <Text style={styles.subheading}>Zip/Postal code</Text>
//               </View>
//               {/* <View style={styles.inputContainer}> */}
//                 <TextInput
//                    style={[styles.input,{borderColor:AppColors.blue,height:35,borderWidth:1}]}
//                   placeholder='Zip/Postal code'
//                   placeholderTextColor={AppColors.gray}
//                 />
//               {/* </View> */}
//             </View>
// <View style={{flexDirection:'row',top:10,paddingHorizontal:10}}>
// <TouchableOpacity style={[styles.loginButton,{paddingRight:5}]}
// // onPress={() => navigation.navigate('Billing')}
// >
//   <View style={styles.loginButtonContent}>
//     <Text style={[styles.loginButtonText,{color:AppColors.white}]}>Save Changes</Text>
//   </View>
// </TouchableOpacity>
// <TouchableOpacity style={[styles.loginButton,{paddingLeft:5}]}
// // onPress={() =>
// //   navigation.navigate('Billing')}
//   >
//   <View style={[styles.loginButtonContent,{backgroundColor:AppColors.lightblue}]}>
//     <Text style={[styles.loginButtonText,{color:AppColors.white}]}>Cancel</Text>
//   </View>
// </TouchableOpacity>
// </View>
//   </View>
//   </View>
//   </ScrollView>
//   <BottomTab/>
//   </View>

//     )
//   }

//   export default EditBilling

//   const styles = StyleSheet.create({
//       container: {
//           flex: 1,
//           backgroundColor:AppColors.offwhite,
//         },
//         outerContainer: {

//            alignItems: 'center',
//         },
//          innerContainer: {

//           width: '91%',
//           // backgroundColor: AppColors.shineblue,
//           // borderRadius: 20,
//           alignItems: 'center',
//           marginTop:10
//         },
//         input: {
//           height: 35,
//           padding: 10,
//           backgroundColor: AppColors.white,
//           borderRadius: 20,
//         },
//         headingtext: {
//           fontSize: 16,
//           fontWeight: '600',
//           color: AppColors.white,
//         },
//         heading: {
//           marginTop: 20
//         },
// loginButton: {
//   width: '50%',
//   alignSelf: 'center',
//   // justifyContent:'space-evenly',
//   marginBottom:25,
//   marginTop:5,

// },
// loginButtonContent: {
//   justifyContent: 'center',
//   alignItems: 'center',
//   height: 30,
//   borderRadius: 20,
//   backgroundColor: AppColors.blue,
//   // width: 162,

// },
// loginButtonText: {
//   color: AppColors.Loginblack,
//   fontSize: 12,
//   fontWeight: '600',
// },
//         headingtext: {
//           fontSize: 16,
//           fontWeight: '600',
//           color: AppColors.blue,
//         },
//         subheading:{
//           color: AppColors.blue,
//            fontWeight: '500',
//             fontSize: 10

//         },
//         // inputContainer:{
//         //   // width: '100%',
//         //   //  backgroundColor: AppColors.white,
//         //   //   borderRadius: 20,
//         //   //   borderWidth:1,
//         //   //   borderColor:AppColors.blue
//         //   borderColor:AppColors.blue,
//         //   height:36,
//         //   borderWidth:1,
//         //   borderRadius:20,
//         //   padding:0,
//         //   margin:0
//         // }

//   })
import React, {useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AppColors from '../../../Constant/AppColors';
import BottomTab from '../../../Components/BottomTab';
import BackButton from '../../../Components/BackButton';
import DropDown from './DropDown';
import DropdownComponent from './Dropdownexample';
import AppFonts from '../../../Constant/AppFonts';

const EditBilling = ({navigation}) => {
  const [DropDownCity, setDropDownCity] = useState(null);
  const [DropDownCityItems] = useState([
    {label: 'Pune', value: 'Pune'},
    {label: 'Beed', value: 'Beed'},
    {label: 'Aurangabad', value: 'Aurangabad'},
    {label: 'Mumbai', value: 'Mumbai'},
    {label: 'Bhusawal', value: 'Bhusawal'},
  ]);

  const [DropDownCountry, setDropDownCountry] = useState(null);
  const [DropDownCountryItems] = useState([
    {label: 'India', value: 'India'},
    {label: 'Pakistan', value: 'Pakistan'},
    {label: 'Arab', value: 'Arab'},
    {label: 'UK', value: 'UK'},
    {label: 'Japan', value: 'Japan'},
  ]);

  const [DropDownState, setDropDownState] = useState(null);
  const [DropDownStateItems] = useState([
    {label: 'Maharashtra', value: 'Maharashtra'},
    {label: 'UP', value: 'UP'},
    {label: 'MP', value: 'MP'},
    {label: 'Rajesthan', value: 'Rajesthan'},
    {label: 'Kashmir', value: 'Kashmir'},
  ]);
  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />
      <ScrollView>
        <View style={[styles.outerContainer, {paddingBottom: 100}]}>
          <View style={styles.innerContainer}>
            <View style={styles.heading}>
              <Text style={styles.headingtext}>Edit Billing Address</Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.subheading}>
                House Number/Building Number*
              </Text>
              <TextInput
                style={styles.input}
                placeholder=" Enter House Number/Building Number"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.subheading}>Street Name/Area</Text>
              <TextInput
                style={styles.input}
                placeholder="Street Name/Area"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.subheading}>Country*</Text>

              {/* <DropDown
                DropDownvalue={DropDownCountry}
                setDropDownValue={setDropDownCountry}
                DropDownitems={DropDownCountryItems}
                placeholder={"Select Country..."}
              /> */}
              <DropdownComponent
                data={DropDownCountryItems.map(item => item.label)}
                placeholder="Choose Country"
                onSelect={setDropDownCountry}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.subheading}>State*</Text>
              {/* <DropDown
                DropDownvalue={DropDownState}
                setDropDownValue={setDropDownState}
                DropDownitems={DropDownStateItems}
                placeholder={"Select State..."}
              /> */}
              <DropdownComponent
                data={DropDownStateItems.map(item => item.label)}
                placeholder="Choose State"
                onSelect={setDropDownState}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.subheading}>Town/City*</Text>

              <DropdownComponent
                data={DropDownCityItems.map(item => item.label)}
                placeholder="Choose City"
                onSelect={setDropDownCity}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.subheading}>Zip/Postal code</Text>
              <TextInput
                style={styles.input}
                placeholder="Zip/Postal code"
                placeholderTextColor={AppColors.gray}
              />
            </View>

            <View
              style={{flexDirection: 'row', top: 20, paddingHorizontal: 10}}>
              <TouchableOpacity
                style={[styles.loginButton, {paddingRight: 5}]}
                // onPress={() => navigation.navigate('Billing')}
                onPress={() => navigation.goBack()}
              >
                <View style={styles.loginButtonContent}>
                  <Text
                    style={[styles.loginButtonText, {color: AppColors.white}]}>
                    Save Changes
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.loginButton, {paddingLeft: 5}]}
                // onPress={() =>
                //   navigation.navigate('EditBilling')}
                onPress={() => navigation.goBack()}
              >
                <View
                  style={[
                    styles.loginButtonContent,
                    {backgroundColor: AppColors.lightblue},
                  ]}>
                  <Text
                    style={[styles.loginButtonText, {color: AppColors.white}]}>
                    Cancel
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomTab />
    </View>
  );
};

export default EditBilling;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.offwhite,
  },
  outerContainer: {
    alignItems: 'center',
  },
  innerContainer: {
    width: '91%',
    alignItems: 'center',
    marginTop: 10,
  },
  headingtext: {
    fontSize: 16,
    fontFamily:AppFonts.RubikSemiBold,
    color: AppColors.blue,
  },
  heading: {
    marginTop: 20,
  },
  inputContainer: {
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  input: {
   
    padding: 15,
    backgroundColor: AppColors.white,
    borderRadius: 20,
    borderColor: AppColors.blue,
    borderWidth: 1,
    fontFamily:AppFonts.RubikMedium,
    color:AppColors.Tab,
    fontSize:12,
    paddingVertical:5
  },

  loginButton: {
    width: '50%',
    alignSelf: 'center',
    // justifyContent:'space-evenly',
  
   
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.blue,
    // width: 162,
  },
  loginButtonText: {
    color: AppColors.Loginblack,
    fontSize: 12,
    fontFamily:AppFonts.RubikSemiBold

  },
  subheading: {
    fontSize: 10,
   fontFamily:AppFonts.RubikRegular,
    marginBottom: 5,
    color: AppColors.blue,
  },
});
////////////////////////////////////////
