import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import AppColors from '../../Constant/AppColors';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';

const Ready = ({navigation}) => {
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
          style={{
            width: 200,
            height: 37,
            resizeMode: "contain",
            marginBottom: 90,
          }}
        />

        <Image
          source={AppImage.Ready}
          style={{width: 292, height: 275, resizeMode: 'contain'}}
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
              fontFamily: AppFonts.RubikSemiBold,
            }}>
            Get Ready to Drive!
          </Text>
          <Text
            style={{
              color: AppColors.white,
              marginTop: 8,
              lineHeight: 22,
              fontFamily: AppFonts.MontserratMedium,
            }}>
            from economy to luxury, find the perfect car to match your needs.
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              position: 'absolute',
              bottom: 10,
              marginLeft: 16,
            }}>
            <View style={{flexDirection: 'row', width: '50%'}}>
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
              <View
                style={{
                  height: 10,
                  width: 36,
                  borderRadius: 5,
                  backgroundColor: AppColors.white,
                  marginHorizontal: 5,
                  backgroundColor: AppColors.lightblue,
                }}></View>
            </View>
            <TouchableOpacity
              style={{width: '50%'}}
              onPress={() => navigation.navigate('Start')}>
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
                <Text style={{color: AppColors.white, fontSize: 16,fontFamily:AppFonts.RubikSemiBold}}>
                  Continue
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Ready;

const styles = StyleSheet.create({});
