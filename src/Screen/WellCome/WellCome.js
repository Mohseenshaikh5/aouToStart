import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import AppColors from '../../Constant/AppColors';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';

const WellCome = ({navigation}) => {
  return (
    <View style={{flex: 1}}>
      <View
        style={{
          backgroundColor: AppColors.white,
          width: '100%',
          height: '65%',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={AppImage.autostradlogo}
          style={{width: '80%', resizeMode: 'center'}}
        />
      </View>
      <View
        style={{
          backgroundColor: AppColors.shineblue,
          width: '100%',
          height: '35%',
          justifyContent: 'center',
        }}>
        <View
          style={{
            width: '100%',
            height: '70%',
            paddingHorizontal: 10,
            margin: 10,
          }}>
          <Text
            style={{
              color: AppColors.white,
              fontSize: 20,
              fontSize: 24,
             fontFamily:AppFonts.RubikSemiBold
            }}>
           Welcome to
            <Text
            style={{
              color: AppColors.white,
              fontSize: 20,
              fontSize: 24,
             fontFamily:AppFonts.RubikBoldItalic,
            
            }}>
          {" "}autostrad
          </Text>
           
          </Text>
          <Text
            style={{
              color: AppColors.white,
              fontSize: 14,
          fontFamily:AppFonts.MontserratSemiBold,
              marginTop: 8,
              width:"80%"
            }}>
            your gateway to a seamless car rental experience!
          </Text>
          <View
            // style={{backgroundColor:'red',height:40,marginTop:30}}>
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              position: 'absolute',
              bottom: 10,
              marginLeft: 13,
            }}>
            {/* <View style={{height:10,width:'10%',backgroundColor:AppColors.white,borderRadius:5}}> */}
            <View style={{flexDirection: 'row', width: '50%'}}>
              <View
                style={{
                  height: 10,
                  width: 36,
                  borderRadius: 5,
                  backgroundColor: AppColors.lightblue,
                  marginHorizontal: 5,
                }}></View>
              <View
                style={{
                  height: 10,
                  width: 10,
                  borderRadius: 5,
                  backgroundColor: AppColors.white,
                  hitemarginHorizontal: 5,
                }}></View>
              <View
                style={{
                  height: 10,
                  width: 10,
                  borderRadius: 5,
                  backgroundColor: AppColors.white,
                  marginHorizontal: 5,
                }}></View>
            </View>
            <TouchableOpacity
              style={{width: '50%'}}
              onPress={() => navigation.navigate('RentACar')}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 30,
                  paddingHorizontal: 20,
                  borderRadius: 20,
                  width: '50%',
                  backgroundColor: AppColors.lightblue,
                  width: 162,
                }}>
                <Text
                  style={{
                    color: AppColors.white,
                    fontSize: 14,
                  fontFamily:AppFonts.RubikSemiBold
                  }}>
                  Continue
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
    // </View>
  );
};

export default WellCome;

const styles = StyleSheet.create({});
