import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CustomeHeaderBack from '../../../../Components/CustomeHeaderBack';
import AppImage from '../../../../Constant/AppImage';
import AppColors from '../../../../Constant/AppColors';
import AppFonts from '../../../../Constant/AppFonts';

const EmiratesID = ({navigation}) => {
  return (
    <View style={styles.Containers}>
      <CustomeHeaderBack
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
        titlestyle={{fontWeight: 600, fontSize: 16}}
        rightBtn={
          <TouchableOpacity>
            <Image
              source={AppImage.Language}
              style={{
                height: 15,
                width: 17,
                marginRight: 10,
                tintColor: AppColors.Blue,
              }}
            />
          </TouchableOpacity>
        }
      />
      <View style={styles.BlueBox}>
        <View style={styles.heading}>
          <Text style={styles.headingText}>Emirates ID</Text>
        </View>
        <View
          style={{
            marginTop: 10,
            marginLeft: 10,
            justifyContent: 'center',
            marginEnd: 10,
          }}>
          <View style={{}}>
            <Text
                        style={{color: AppColors.blue,fontFamily:AppFonts.RubikMedium, fontSize: 10}}>

              Front
            </Text>
          </View>
          <TouchableOpacity
            // onPress={()=>{
            //   navigation.navigate('EmiratesIDScanner',{conf:1})
            // }}
            onPress={() => {
              navigation.navigate('EmiratesIDImportnew');
            }}
            style={{
              width: 317,
              backgroundColor: AppColors.white,
              borderRadius: 20,
              height: 30,
              padding: 6,
              backgroundColor: AppColors.lightblue,
              borderRadius: 20,
              marginTop: 5,
              alignItems: 'center',
            }}>
            <Text
              style={{
               fontFamily:AppFonts.RubikSemiBold,
                fontSize: 12,
                color: AppColors.white,
              }}>
              Scan Now
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            marginTop: 10,
            marginLeft: 10,
            justifyContent: 'center',
            marginEnd: 10,
          }}>
          <View style={{}}>
            <Text
              style={{color: AppColors.blue,fontFamily:AppFonts.RubikMedium, fontSize: 10}}>
              Back
            </Text>
          </View>
          <TouchableOpacity
            //  onPress={()=>{
            //   navigation.navigate('EmiratesIDScanner',{conf:2})
            //  }}
            onPress={() => {
              navigation.navigate('EmiratesIDImportnew');
            }}
            style={{
              width: 317,
              backgroundColor: AppColors.white,
              borderRadius: 20,
              height: 30,
              padding: 6,
              backgroundColor: AppColors.lightblue,
              borderRadius: 20,
              marginTop: 5,
              alignItems: 'center',
            }}>
            <Text
              style={{
                fontFamily:AppFonts.RubikSemiBold,
                fontSize: 12,
                color: AppColors.white
              }}>
              Scan Now
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default EmiratesID;

const styles = StyleSheet.create({
  Containers: {
    flex: 1,
    alignItems: 'center',
  },
  BlueBox: {
    width: 347,
    height: 205,
    marginTop: 10,

    borderRadius: 14,
  },
  headingText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikMedium,
    color: AppColors.blue,
  },
  heading: {
    marginTop: 30,
    alignItems: 'center',
  },
});
