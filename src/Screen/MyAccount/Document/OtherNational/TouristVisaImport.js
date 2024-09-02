import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CustomeHeaderBack from '../../../../Components/CustomeHeaderBack';
import AppColors from '../../../../Constant/AppColors';
import AppImage from '../../../../Constant/AppImage';

const TouristVisaImport = ({navigation, route}) => {
  const conf = route?.params?.conf;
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
          <Text style={styles.headingText}>Tourist Visa{conf}</Text>
        </View>
        <View
          style={{
            marginTop: 10,
            marginLeft: 10,
            justifyContent: 'center',
            marginEnd: 10,
          }}>
          {/* <View style={{ }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Front</Text>
            </View> */}
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('TouristVisaScanner', {conf: 1});
            }}
            style={{
              width: 317,
              backgroundColor: AppColors.white,
              borderRadius: 20,
              height: 30,
              padding: 6,
              backgroundColor: AppColors.faintblue,
              borderRadius: 20,
              alignItems: 'center',
            }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('ResidentUAE');
              }}>
              <Text
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  color: AppColors.Loginblack,
                }}>
                View Document
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default TouristVisaImport;

const styles = StyleSheet.create({
  Containers: {
    flex: 1,
    alignItems: 'center',
  },
  BlueBox: {
    width: 347,
    height: 100,
    marginTop: 10,
    backgroundColor: AppColors.white,
    borderRadius: 14,
  },
  headingText: {
    fontSize: 14,
    fontWeight: '500',
    color: AppColors.blue,
  },
  heading: {
    marginTop: 20,
    alignItems: 'center',
  },
});
