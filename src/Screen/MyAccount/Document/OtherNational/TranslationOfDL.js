import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import CustomeHeaderBack from '../../../../Components/CustomeHeaderBack';
import AppColors from '../../../../Constant/AppColors';
import AppImage from '../../../../Constant/AppImage';
import AppFonts from '../../../../Constant/AppFonts';

const TranslationOfDL = ({navigation}) => {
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
          <Text style={styles.headingText}>Translation Of DL</Text>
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
              style={{color: AppColors.blue, fontSize: 10,fontFamily:AppFonts.RubikMedium}}>
              Front
            </Text>
          </View>
          <TouchableOpacity
            // onPress={()=>{
            //   navigation.navigate('TranslationScanner',{conf:1})
            // }}
            onPress={() => {
              navigation.navigate('TranslationOfDLimport');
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
                fontWeight: AppFonts.RubikSemiBold,
                fontSize: 12,
                color: AppColors.white,
              }}>
              Scan Now
            </Text>
          </TouchableOpacity>
        </View>
        {/* <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
            <View style={{ }}>
              <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Back</Text>
            </View>
            <TouchableOpacity
               onPress={()=>{
                navigation.navigate('Scanner',{conf:2})
               }} style={{ width: 317, backgroundColor: AppColors.white, borderRadius: 20,height: 30,
             padding: 6,
             backgroundColor: AppColors.faintblue,
             borderRadius: 20,marginTop:5,alignItems:'center'}}>
              <Text style={{fontWeight:600,fontSize:12,color:AppColors.Loginblack}}>Scan Now</Text>
              </TouchableOpacity>
              </View> */}
      </View>
    </View>
  );
};

export default TranslationOfDL;

const styles = StyleSheet.create({
  Containers: {
    flex: 1,
    alignItems: 'center',
  },
  BlueBox: {
    width: 347,
    height: 154,
    marginTop: 10,
    // backgroundColor:AppColors.shineblue,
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
