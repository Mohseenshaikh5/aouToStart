import React from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Image,
  Linking, // Import Linking from React Native
} from 'react-native';
import AppFonts from '../../Constant/AppFonts';
import AppColors from '../../Constant/AppColors';
import AppImage from '../../Constant/AppImage';
import BottomTab from '../../Components/BottomTab';

const data = [
  {id: '1', title: 'Contact Us', nav: "Contactus"},
  {id: '2', title: 'Awards and Recognition',nav: "Award"},
  {id: '3', title: 'Corporate Responsibility', soon: 'coming soon!',img:AppImage.soon},
  {id: '4', title: 'Careers', nav: "Career"},
  {id: '5', title: 'Privacy Policy', nav: "PrivacyPolicy"},  // Privacy Policy item
  {id: '6', title: 'Terms and Conditions', nav: "TermsandConditions"},  // Terms and Conditions item
];

const Compantandlegel = ({navigation}) => {
  const renderItem = ({item}) => (
  //   <TouchableOpacity
  //     style={styles.item}
  //     onPress={() => {
  //       if (item.title === 'Privacy Policy') {
  //         // Open the Privacy Policy URL
  //         Linking.openURL('https://www.autostrad.com/en/privacy-policy');
  //       } else if (item.title === 'Terms and Conditions') {
  //         // Open the Terms and Conditions URL
  //         Linking.openURL('https://www.autostrad.com/en/terms-and-conditions');
  //       } else if (item.nav) {
  //         // Navigate if the item has a navigation route
  //         navigation.navigate(item.nav);
  //       }
  //     }}
  //   >
  //     <Text style={styles.title}>{item.title}</Text>
  //   </TouchableOpacity>
  // );
  <TouchableOpacity
  style={styles.item}
  onPress={() => {
    if (item.nav) {
      // Navigate to the respective screen
      navigation.navigate(item.nav);
    }
  }}
>
  <Text style={styles.title}>{item.title}</Text>
  {item.soon && (
        <View style={{flexDirection:"row",alignItems:"center"}}>
        <Image
        source={item.img}
        style={{
          width: 25,
          height: 24,
          resizeMode: 'contain',
          marginHorizontal: 10,
        }}
      />
        <Text
          style={{
            fontSize: 10,
            color: '#1F366C', // Red color for "coming soon!" text
            fontFamily: AppFonts.MontserratBold,
            textAlign: 'center',
            marginTop: 5,
          }}>
          {item.soon}
        </Text>
        </View>

      )}

</TouchableOpacity>
);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => 
          // navigation.goBack()
          navigation?.replace("MyDrawer")
          }>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />
      <BottomTab />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    marginTop: 10,
  },
  item: {
    backgroundColor: '#FFFFFF',
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    marginHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7E7E9',
    flexDirection:"row",alignItems:"center"
  },
  title: {
    fontSize: 14,
    color: '#000000',
    fontFamily: AppFonts.MontserratSemiBold,
    textAlign: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'space-between',
    height: 56,
  },
  icon: {
    width: 17,
    height: 15,
    resizeMode: 'contain',
  },
  iconm: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  headerText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikMedium,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.blue,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
});

export default Compantandlegel;
