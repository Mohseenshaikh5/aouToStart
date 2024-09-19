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
  
    ' CV (Resume)',
    ' Holds a valid UAE Heavy Driving License',
    ' Have a valid ITC Permit',
    ' Emirates ID holder',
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
      <Text style={styles.keyFeatureText}>- {item}</Text>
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
        <TouchableOpacity onPress={() => navigation.goBack()}>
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
            elevation:1,
            paddingBottom:10,
            margin:20
          }}>
          <Text style={styles.carName}>School Bus Drivers</Text>
          <View>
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
            {/* <CustomCarousel/> */}
            <Image
              source={AppImage.BusDriver}
              style={{
                height: 156,
                width: '90%',
                alignSelf: 'center',
                resizeMode: "stretch"
              }}
            />
          </View>
          <View style={{marginTop: 9}}>
            <Text style={styles.text}>
              Autostrad International Vehicle Leasing Sole Proprietorship LLC
            </Text>
          </View>
          <View
            style={{
              marginTop: 2,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{width: '90%'}}>
              <Text style={styles.locationtext}>
                PO BOX 8279 Abu Dhabi, United Arab Emirates Tel: +971 28152700
              </Text>
            </View>
            {/* <View>
              <Image source={AppImage.maplocation} style={styles.maplocation} />
            </View> */}
          </View>
         
          <View style={{marginTop: 9}}>
            <Text style={styles.text}>
            Autostrad International Vehicle Leasing LLC.
            </Text>
          </View>
          <View
            style={{
              marginTop: 2,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{width: '90%'}}>
              <Text style={styles.locationtext}>
                PO BOX 8279 Abu Dhabi, United Arab Emirates Tel: +971 28152700
              </Text>
            </View>
            {/* <View>
              <Image source={AppImage.maplocation} style={styles.maplocation} />
            </View> */}
          </View>
          <View style={{marginTop: 9}}>
            <Text style={styles.text}>
           Location
            </Text>
          </View>
          <View
            style={{
              marginTop: 2,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{width: '90%'}}>
              <Text style={styles.locationtext}>
              Abu Dhabi
              </Text>
            </View>
            {/* <View>
              <Image source={AppImage.maplocation} style={styles.maplocation} />
            </View> */}
          </View>
          <View style={{marginTop: 9}}>
            <Text style={styles.text}>
            Experience:
            </Text>
          </View>
          <View
            style={{
              marginTop: 2,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{width: '90%'}}>
              <Text style={styles.locationtext}>
              1-2 Years
              </Text>
            </View>
            {/* <View>
              <Image source={AppImage.maplocation} style={styles.maplocation} />
            </View> */}
          </View>
          
          {/* Description */}
         
          <Text style={styles.sectionTitle}>Requirements:</Text>
          <FlatList
            data={keyFeatures}
            renderItem={renderKeyFeatureItem}
            keyExtractor={(item, index) => index.toString()}
          />
         
         <Text style={styles.sectionTitle}>Ready to join the team? We're hosting walk-in interviews!</Text>

         <View style={{width: '90%'}}>
              <Text style={styles.locationtext}>
              Dates: 
              <Text style={styles.locationtext}>
             
              July 16th - 20th, 2024
              </Text>
             
              </Text>

              <Text style={styles.locationtext}>
             
              Time: 9:00 AM - 5:00 PM
              </Text>
              <Text style={styles.locationtext}>
              Location: Autostrad Rent A Car Musaffah - M2 (Behind ABB) - Abu Dhabi
              </Text>
              <Text style={[styles.locationtext,{marginTop:12}]}>
Don't miss out! Share this post with anyone who might be interested!              </Text>
             
            </View>
        
        </View>
      </ScrollView>
      <BottomTab />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    backgroundColor: '#f4f4f4',
    paddingBottom:90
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
    alignItems: 'center',
    paddingHorizontal:20,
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
    fontSize: 12,
    lineHeight: 14,
    marginBottom: 10,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikSemiBold,
    marginHorizontal: 10,
    marginTop:9,
    width:"90%"
  },
  keyFeatureItem: {
    marginBottom: 5,
  },
  keyFeatureText: {
    fontSize: 12,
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
  locationtext: {
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
    color: AppColors.Tab,
    marginHorizontal:10

    
  },
  text: {
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 12,
    color: AppColors.Tab,
    marginHorizontal:10
  },

});

export default CarDetails;
