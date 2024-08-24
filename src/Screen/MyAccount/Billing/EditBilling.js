import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppColors from '../../../Constant/AppColors'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import BackButton from '../../../Components/BackButton'
import BottomTab from '../../../Components/BottomTab'
const EditBilling = ({navigation}) => {
    return (
      <View style={styles.container}>
             <BackButton navigation={navigation} />

<ScrollView>
        <View style={[styles.outerContainer,{paddingBottom:100}]}>
          <View style={styles.innerContainer}>
            <View style={styles.heading}>
              <Text style={styles.headingtext}> Edit Billing Adress</Text>
            </View>
  
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
            <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>House Number/Building Number*</Text>
              </View>
              <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='House Number/Building Number'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
              <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Street Name/Area</Text>
              </View>
              <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='Street Name/Area'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
              <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Country</Text>
              </View>
              <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='Country'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
              <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>State</Text>
              </View>
              <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='State'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
              <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Town/City</Text>
              </View>
              <View style={{ width:'100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='Town/City'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 ,width: '100%',paddingHorizontal:10 ,width: '100%',paddingHorizontal:10 }}>
              <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Zip/Postal code</Text>
              </View>
              <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='Enter your text here'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{flexDirection:'row',top:10,paddingHorizontal:10}}>
            <TouchableOpacity style={[styles.loginButton,{paddingRight:5}]} 
            // onPress={() => navigation.navigate('Billing')}
            > 
              <View style={styles.loginButtonContent}>
                <Text style={[styles.loginButtonText,{color:AppColors.black}]}>Save Change</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.loginButton,{paddingLeft:5}]} 
            // onPress={() => 
            //   navigation.navigate('Billing')}
              > 
              <View style={[styles.loginButtonContent,{backgroundColor:'white'}]}>
                <Text style={[styles.loginButtonText,{color:AppColors.Iebony}]}>Cancle</Text>
              </View>
            </TouchableOpacity>
            </View>
  </View>
  </View>
  </ScrollView>
  {/* <BottomTab/> */}
  </View>
  
  
      
    )
  }
  
  export default EditBilling
  
  const styles = StyleSheet.create({
      container: {
          flex: 1,
          backgroundColor:AppColors.offwhite,
        },
        outerContainer: {
         
           alignItems: 'center',
        },
         innerContainer: {
           
          width: '91%',
          backgroundColor: AppColors.shineblue,
          borderRadius: 20,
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
          color: AppColors.white,
        },
        heading: {
          marginTop: 20
        },
        loginButton: {
          width: '50%',
          alignSelf: 'center',
          // justifyContent:'space-evenly',
          marginBottom:25,
          marginTop:5,
          
      
        },
        loginButtonContent: {
          justifyContent: 'center',
          alignItems: 'center',
          height: 30,
          borderRadius: 20,
          backgroundColor: AppColors.golden,
          // width: 162,
          
        },
        loginButtonText: {
          color: AppColors.Loginblack,
          fontSize: 12,
          fontWeight: '600',
        },
        headingtext: {
          fontSize: 16,
          fontWeight: '600',
          color: AppColors.white,
        },
        
  })
