import {View, Image, StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import AppColors from '../../Constant/AppColors';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';

const RentACar = ({navigation}) => {
  return (
    <View style={{flex: 1}}>
      <View style={styles.header}>
        <Image
          source={AppImage.autostradlogo}
          style={{
            width: "90%",
            height: 37,
            resizeMode: "contain",
            marginBottom: 90,
          }}
        />
        <Image source={AppImage.NavCar} style={styles.NavCar} />
      </View>
      <View style={styles.footer}>
        <View style={styles.footerContent}>
          <Text style={{color: AppColors.white, fontSize: 24, fontFamily:AppFonts.RubikSemiBold}}>
            Rent a Car?!
          </Text>
          <Text
            style={{
              color: AppColors.white,
              fontSize: 14,
            fontFamily:AppFonts.MontserratMedium,
              marginTop: 8,
              lineHeight: 18,
            }}>
            Discoverthe easiest way to rent a car with autostrad.whether you're
            planning a business trip or a weekend getaway,we've got the perfect
            ride for you{' '}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',

              position: 'absolute',
              bottom: 10,
              marginLeft: 10,
            }}>
            <View style={{flexDirection: 'row', width: '50%'}}>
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
                  backgroundColor: AppColors.lightblue,
                  marginHorizontal: 5,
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
              onPress={() => navigation.navigate('Ready')}>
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
                    fontWeight: 600,
                  }}>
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

export default RentACar;

const styles = StyleSheet.create({
  header: {
    backgroundColor: AppColors.white,
    width: '100%',
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
    
  },

  NavCar: {
    width: 276,
    height: 280,
    resizeMode: 'contain',
  },
  footer: {
    backgroundColor: AppColors.shineblue,
    width: '100%',
    height: '35%',
    justifyContent: 'center',
  },
  footerContent: {
    width: '100%',
    height: '70%',
    paddingHorizontal: 10,
    margin: 10,
  },
});
