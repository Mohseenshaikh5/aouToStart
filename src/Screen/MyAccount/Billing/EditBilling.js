import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppColors from '../../../Constant/AppColors'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
const EditBilling = ({navigation}) => {
    return (
      <View style={styles.container}>
        <CustomeHeaderBack 
          backgroundColor={AppColors.white}
          title={''}
          titleColor={AppColors.white}
        />
        <View style={styles.outerContainer}>
          <View style={styles.innerContainer}>
            <View style={styles.heading}>
              <Text style={styles.headingtext}>Billing Adress</Text>
            </View>
  
            <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
              <View style={{ margin: 5 }}>
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>House Number/Building Number*</Text>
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
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Street Name/Area</Text>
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
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Country</Text>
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
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>State</Text>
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
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Town/City</Text>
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
                <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Zip/Postal code</Text>
              </View>
              <View style={{ width: 340, backgroundColor: AppColors.white, borderRadius: 20 }}>
                <TextInput
                  style={styles.input}
                  placeholder='Enter your text here'
                  placeholderTextColor={AppColors.gray}
                />
              </View>
            </View>
            <View style={{flexDirection:'row',marginLeft:12,top:10}}>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Billing')}> 
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Save Change</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Billing')}> 
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Save Change</Text>
              </View>
            </TouchableOpacity>
            </View>
  </View>
  </View>
  </View>
  
  
      
    )
  }
  
  export default EditBilling
  
  const styles = StyleSheet.create({
      container: {
          flex: 1,
        },
        outerContainer: {
          backgroundColor: 'white',
          justifyContent: 'center',
           alignItems: 'center',
        },
         innerContainer: {
          height: '84%',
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
        loginButton: {
          width: '50%',
          alignSelf: 'center',
          justifyContent:'space-evenly'
        //   top:25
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
        headingtext: {
          fontSize: 16,
          fontWeight: '600',
          color: AppColors.white,
        },
        heading: {
          marginTop: 20
        }
  })