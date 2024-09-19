import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack';
import AppImage from '../../../Constant/AppImage';
import BottomTab from '../../../Components/BottomTab';
import AppColors from '../../../Constant/AppColors';
const AdditionalDriverDetails = ({navigation}) => {
  return (
    <View style={{flex: 1, backgroundColor: AppColors.offwhite}}>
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
                tintColor: AppColors.shineblue,
              }}
            />
          </TouchableOpacity>
        }
      />
      <View
        style={{
          // height:'80%',
          width: '100%',
        }}>
        <View style={{alignItems: 'center', marginTop: 15}}>
          <Text style={{color: AppColors.blue, fontWeight: 700, fontSize: 14}}>
            Additional Driver Details
          </Text>
        </View>

        <View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('HomeCountryDrivingLicense');
            }}
            style={styles.imageContainer}>
            <Image
              source={AppImage.plus}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.textWrapper}>
              <Text style={styles.text}>Add Home country Driving License</Text>
            </View>
            <Image
              source={AppImage.caret}
              style={styles.caretImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <View
            style={{
              height: 0.8,
              width: '70%',
              backgroundColor: AppColors.Line,
              marginLeft: 55,
            }}></View>

          <TouchableOpacity
            onPress={() => navigation.navigate('UAEDrivingLicense')}
            style={styles.imageContainer}>
            <Image
              source={AppImage.plus}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.textWrapper}>
              <Text style={styles.text}>Add UAE Driving License</Text>
            </View>
            <Image
              source={AppImage.caret}
              style={styles.caretImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View
            style={{
              height: 0.8,
              width: '70%',
              backgroundColor: AppColors.Line,
              marginLeft: 55,
            }}></View>
          <TouchableOpacity
            onPress={() => navigation.navigate('EmiratesID')}
            style={styles.imageContainer}>
            <Image
              source={AppImage.plus}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.textWrapper}>
              <Text style={styles.text}>Add Emirates ID</Text>
            </View>
            <Image
              source={AppImage.caret}
              style={styles.caretImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View
            style={{
              height: 0.8,
              width: '70%',
              backgroundColor: AppColors.Line,
              marginLeft: 55,
            }}></View>
        </View>
      </View>
      <BottomTab />

    </View>
  );
};

export default AdditionalDriverDetails;
const styles = StyleSheet.create({
  imageContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  image: {
    width: 24,
    height: 24,
    marginLeft: 10,
  },
  caretImage: {
    width: 6,
    height: 10,
    marginTop: 5,
    marginRight: 20,
    color: AppColors.Tab,
  },
  textWrapper: {
    marginLeft: 8,
    flex: 1,
  },
  text: {
    fontWeight: '500',
    fontSize: 14,
    color: AppColors.Tab,
  },
});
