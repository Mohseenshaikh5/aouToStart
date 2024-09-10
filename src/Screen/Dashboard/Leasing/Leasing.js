
import React from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Image,
} from 'react-native';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';
import AppColors from '../../../Constant/AppColors';
import BottomTab from '../../../Components/BottomTab';
// import AppFonts from '../../Constant/AppFonts';
// import AppColors from '../../Constant/AppColors';
// import AppImage from '../../Constant/AppImage';
// import BottomTab from '../../Components/BottomTab';

const data = [
  {id: '1', title: 'Request a Quote',nav:"QuotationRequest"},
  {id: '2', title: 'Corporate Leasing',nav:'CorporateLeasing'},
  {id: '3', title: 'Buses and Commercial Vehicles',nav:'BusesandCommercialVehicles'},
//   {id: '4', title: 'Careers',nav:"Career"},
//   {id: '5', title: 'Privacy Policy'},
//   {id: '6', title: 'Terms and Conditions'},
];

const Leasing = ({navigation}) => {
  const renderItem = ({item}) => (
    <TouchableOpacity style={styles.item} onPress={()=>navigation.navigate(item.nav)}>
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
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
            <BottomTab isSelectedTitle={"Home"}/>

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
    marginBottom:20,
    justifyContent: 'space-between', // Evenly distribute space between elements
    height: 56, // Height of the header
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

export default Leasing;
