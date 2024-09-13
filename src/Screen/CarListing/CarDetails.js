import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';
import AppColors from '../../Constant/AppColors';
import CustomCarousel from './CustomCarousel';
import BottomTab from '../../Components/BottomTab';

const CarDetails = ({navigation}) => {
  const features = [
    {id: 1, icon: '🛡️', label: 'Air Bags'},
    {id: 2, icon: '🔊', label: 'Bluetooth'},
    {id: 3, icon: '🚪', label: '4Doors'},
    {id: 4, icon: '🛢️', label: 'Petrol'},
    {id: 5, icon: '🧳', label: '2 Suitcases'},
  ];

  const renderFeatureItem = ({item}) => (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{item.icon}</Text>
      <Text style={styles.featureLabel}>{item.label}</Text>
    </View>
  );
  const keyFeatures = [
    '1.2L Engine “MIVEC”',
    'Cruise Control',
    'Remote Keyless Entry',
    'Hands-free phone and voice recognition',
    'Storage capacity of 450 liter',
  ];

  const safetyFeatures = [
    'Driver and Passenger SRS Airbags in the event of a collision',
    'Reinforced Impact Safety Evolution (RISE)',
    '4-Wheel Anti-lock Brake System (4ABS)',
    'Electronic Brake-force Distribution (EBD)',
    'Active Stability Control',
    'Tire Pressure Monitoring System',
  ];

  const renderKeyFeatureItem = ({item}) => (
    <View style={styles.keyFeatureItem}>
      <Text style={styles.keyFeatureText}>• {item}</Text>
    </View>
  );
  const renderSaftyFeatureItem = ({item}) => (
    <View style={styles.keyFeatureItem}>
      <Text style={styles.keyFeatureText}>• {item}</Text>
    </View>
  );
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
         onPress={() => navigation.goBack()}
         >
     
         
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            backgroundColor: 'white',
            borderColor: '#E7E7E9',
            borderRadius: 10,
            margin:20,
            elevation:1,
            marginBottom:90
          }}>
          <Text style={styles.carName}>Mitsubishi Attrage</Text>
          <View >
            {/* Image Slider */}
            {/* <FlatList
              horizontal
              data={[
                {id: 1, src: AppImage.Carlistingcar},
                {id: 2, src: AppImage.Carlistingcar},
              ]}
              renderItem={({item}) => (
                <Image source={item.src} style={styles.carImage} />
              )}
              keyExtractor={item => item.id.toString()}
              showsHorizontalScrollIndicator={false}
            /> */}
            <CustomCarousel/>
          </View>
          <View style={styles.carInfo}>
            <View style={styles.featureContainer}>
              <Image
                source={AppImage.Airbag}
                style={{width: 34, height: 24, resizeMode: 'contain'}}
              />
              <Text style={styles.featureIcontext}>Air Bags</Text>
            </View>
            <View style={styles.featureContainer}>
              <Image
                source={AppImage.bluetooth}
                style={{width: 26, height: 24, resizeMode: 'contain'}}
              />
              <Text style={styles.featureIcontext}>Bluetooth</Text>
            </View>
            <View style={styles.featureContainer}>
              <Image
                source={AppImage.Door}
                style={{width: 17, height: 23, resizeMode: 'contain'}}
              />
              <Text style={styles.featureIcontext}>4Doors</Text>
            </View>
          </View>
          <View style={styles.carInfo}>
            <View style={styles.featureContainer}>
              <Image
                source={AppImage.Seat}
                style={{width: 17, height: 23, resizeMode: 'contain'}}
              />
              <Text style={styles.featureIcontext}>5</Text>
            </View>
            <View style={styles.featureContainer}>
              <Image
                source={AppImage.petrol}
                style={{width: 34, height: 24, resizeMode: 'contain'}}
              />
              <Text style={styles.featureIcontext}>Petrol</Text>
            </View>
            <View style={styles.featureContainer}>
              <Image
                source={AppImage.Suitecase}
                style={{width: 26, height: 24, resizeMode: 'contain'}}
              />
              <Text style={styles.featureIcontext}>2 Suitcases</Text>
            </View>
          </View>
          {/* Description */}
          <Text style={styles.description}>
            There’s a lot to love about the Mitsubishi Attrage. With seating
            capacity for 5, this compact sedan offers unbeatable fuel efficiency
            and easy maneuverability that meets your highest expectations.
            Inside, you’ll find a surprisingly roomy interior with wide-ranging
            amenities including seats upholstered in plush black fabric teamed
            with high-quality wood trim. More
          </Text>
          <Text style={styles.sectionTitle}>Key Features:</Text>
          <FlatList
            data={keyFeatures}
            renderItem={renderKeyFeatureItem}
            keyExtractor={(item, index) => index.toString()}
          />
          <Text style={[styles.sectionTitle, {marginTop: 10}]}>
            Safty Features: 
          </Text>
          <FlatList
            data={safetyFeatures}
            renderItem={renderSaftyFeatureItem}
            keyExtractor={(item, index) => index.toString()}
          />

          {/* Enquire Now Button */}
          <TouchableOpacity
            style={styles.enquireButton}
            onPress={() => navigation.navigate('QuotationRequest')}>
            <Text style={styles.enquireText}>Enquire Now</Text>

            <Image
              source={AppImage.threerightarrow}
              style={{
                width: 24,
                height: 12,
                resizeMode: 'contain',
                marginLeft: 20,
              }}></Image>
            <Image
              source={AppImage.rightarrowwhiteback}
              style={{
                width: 30,
                height: 20,
                resizeMode: 'contain',
                marginLeft: 20,
              }}></Image>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <BottomTab isSelectedTitle={'Our Fleet'}  />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
    backgroundColor: '#f4f4f4',
  },
  carImage: {
    width: 300,
    height: 200,
    marginRight: 10,
    borderRadius: 10,
  },
  featuresContainer: {
    marginVertical: 20,
  },
  featureItem: {
    alignItems: 'center',
    marginHorizontal: 15,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureLabel: {
    marginTop: 5,
    fontSize: 14,
  },
  description: {
    fontSize: 10,
    lineHeight: 14,
    marginBottom: 20,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
    marginHorizontal: 10,
    marginTop: 20,
  },

  enquireButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  featureContainer: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  featureIcon: {
    width: 30,
    height: 30,
    marginBottom: 5,
  },
  enquireButton: {
    backgroundColor: '#1F366C',
    height: 35,
    borderRadius: 50,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 40,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
    textAlign: 'center',
  },

  more: {
    backgroundColor: '#FFCE8B',

    borderRadius: 50,
    marginTop: 10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreText: {
    color: AppColors.Tab,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  featureIcontext: {
    color: AppColors.Tab,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
    width: 70,
  },
  carInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    padding:20,
    alignItems: 'center',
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
    fontFamily: AppFonts.RubikRegular,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.white,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },

  sectionTitle: {
    fontSize: 10,
    lineHeight: 14,
    marginBottom: 10,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikSemiBold,
    marginHorizontal: 10,
  },
  keyFeatureItem: {
    marginBottom: 5,
  },
  keyFeatureText: {
    fontSize: 10,
    lineHeight: 14,

    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
    marginHorizontal: 10,
  },
  carName: {
    fontSize: 16,
    fontFamily: AppFonts.RubikSemiBold,
    marginVertical: 10,
    color: AppColors.Tab,
    textAlign: 'center',
  },
});

export default CarDetails;
