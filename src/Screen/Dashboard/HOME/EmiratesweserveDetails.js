import {
  Dimensions,
  FlatList,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import AppImage from '../../../Constant/AppImage';
import LeasingData from '../Leasing/LeasingData';
import {CorporateLeasingFleetManagementData} from '../../../Components/Data';
import MethodOfProcessing from '../../CompanyandLegal/MethodOfProcessing';
import BottomTab from '../../../Components/BottomTab';
import AppFonts from '../../../Constant/AppFonts';
import {useNavigation} from '@react-navigation/native'; // Import useNavigation hook

import AppColors from '../../../Constant/AppColors';
import MapView, {Marker} from 'react-native-maps';
import FaqScreen from '../../FAQ/List';
const {width, height} = Dimensions.get('window'); //    const navigation = useNavigation(); // Get the navigation object

const TermsandConditions = () => {
  const navigation = useNavigation();
  const Gmap = [
    {
      title: 'Dubai International Airport - Terminal 1 Arrival',
      discription: 'Dubai Airport Arrival, Dubai, United Arab Emirates',
      day: 'Sunday to Saturday',
      time: 'Open 24/7',
    },
    {
      title: 'Dubai International Airport - Terminal 1 Arrival',
      discription: 'Dubai Airport Arrival, Dubai, United Arab Emirates',
      day: 'Sunday to Saturday',
      time: 'Open 24/7',
    },
  ];
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <ScrollView
        contentContainerStyle={[styles.scrollViewContainer]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.main}>
          <Text style={styles.maintext}>Rent a car in Dubai </Text>
        </View>
        <View style={{marginLeft: 15, marginTop: 3}}>
          <Text style={[styles.normaltext, {}]}>
            Are you planning a visit to the vibrant city of Dubai and looking
            for the best way to explore its many attractions? Look no further
            than Autostrad Rent a Car, your trusted partner for convenient and
            affordable car rentals in Dubai. With a wide range of vehicles to
            choose from, exceptional customer service, and the freedom to
            explore at your own pace, Autostrad Rent a Car is your ticket to an
            unforgettable Dubai adventure.
          </Text>
        </View>
        <View style={{}}>
          <View>
            <LeasingData item={CorporateLeasingFleetManagementData[19]} />
            <LeasingData item={CorporateLeasingFleetManagementData[20]} />
          </View>
        </View>
        <View style={{marginLeft: 15, marginTop: 3}}>
          <Text style={[styles.normaltext, {}]}>
            With your rental car from Autostrad, the possibilities for exploring
            Dubai are endless. Enjoy the convenience and freedom of exploring
            this dynamic city at your own pace, and make the most of your Dubai
            adventure.
          </Text>
        </View>
        <View style={{marginLeft: 15, marginTop: 3}}>
          <Text style={[styles.normaltext, {}]}>
            Book your car rental with Autostrad Rent a Car today and embark on a
            memorable journey through the heart of Dubai. Whether you're here
            for business or leisure, we've got your transportation needs
            covered. Discover Dubai, your way, with Autostrad!
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.mapContainer,{height:170}]}
          //   onPress={() => navigation.navigate('LocationDetailsScreen')

          //   }
        >
          <View style={styles.textContainer}>
            <Text
              style={{
                color: "#1B3D6B",
                fontFamily: AppFonts.RubikMedium,
                fontSize: 14,
              }}>
              Top Landmarks
            </Text>

            {/* <Image 
              source={AppImage.Basemap}
              style={styles.Basemap}
            /> */}
            <View style={[styles.Basemap,{height:53}]}>
              <MapView
                style={{height: '100%', width: '100%'}}
                initialRegion={{
                  latitude: 25.249167,
                  longitude: 55.352095,
                  latitudeDelta: 0.001,
                  longitudeDelta: 0.0421,
                }}>
                <Marker
                  key={1}
                  coordinate={{
                    latitude: 25.249167,
                    longitude: 55.352095,
                    latitudeDelta: 0.001,
                    longitudeDelta: 0.0421,
                  }}
                  title={'Autostrad Rent A Car'}
                  description={
                    'Autostrad Rent A Car, Dubai International Airport - Terminal 1 Arrival'
                  }
                />
              </MapView>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.text}>Rent a car near Dubai</Text>
            </View>

            <TouchableOpacity style={styles.more} onPress={()=>navigation.navigate("TopLandmark")}>
              <Text style={{color: 'white', fontFamily: AppFonts.RubikMedium}}>
              See Now
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.mapContainer,{height:170}]}
          //   onPress={() => navigation.navigate('LocationDetailsScreen')

          //   }
        >
          <View style={styles.textContainer}>
            <Text
              style={{
                color: "#1B3D6B",
                fontFamily: AppFonts.RubikMedium,
                fontSize: 14,
              }}>
             Neighborhoods UAE
            </Text>

            {/* <Image 
              source={AppImage.Basemap}
              style={styles.Basemap}
            /> */}
            <View style={[styles.Basemap,{height:53}]}>
              <MapView
                style={{height: '100%', width: '100%'}}
                initialRegion={{
                  latitude: 25.249167,
                  longitude: 55.352095,
                  latitudeDelta: 0.001,
                  longitudeDelta: 0.0421,
                }}>
                <Marker
                  key={1}
                  coordinate={{
                    latitude: 25.249167,
                    longitude: 55.352095,
                    latitudeDelta: 0.001,
                    longitudeDelta: 0.0421,
                  }}
                  title={'Autostrad Rent A Car'}
                  description={
                    'Autostrad Rent A Car, Dubai International Airport - Terminal 1 Arrival'
                  }
                />
              </MapView>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.text}>Business Bay</Text>
            </View>

            <TouchableOpacity style={styles.more} onPress={()=>navigation.navigate("TopLandmark")}>
              <Text style={{color: 'white', fontFamily: AppFonts.RubikMedium}}>
              See Now
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        <Text
              style={{
                color: "#1B3D6B",
                fontFamily: AppFonts.RubikMedium,
                fontSize: 14,
                marginHorizontal:20,
                marginTop:10
              }}>
          Available hire points
            </Text>
        <FlatList
          data={Gmap}
          horizontal
          renderItem={({item}) => {
            return (
              <TouchableOpacity
                style={styles.mapContainer}
                //   onPress={() => navigation.navigate('LocationDetailsScreen')

                //   }
              >
                <View style={styles.textContainer}>
                  <Text
                    style={{
                      color: AppColors.Tab,
                      fontFamily: AppFonts.RubikMedium,
                      fontSize: 14,
                    }}>
                    {item?.title}
                  </Text>

                  {/* <Image 
              source={AppImage.Basemap}
              style={styles.Basemap}
            /> */}
                  <View style={styles.Basemap}>
                    <MapView
                      style={{height: '100%', width: '100%'}}
                      initialRegion={{
                        latitude: 25.249167,
                        longitude: 55.352095,
                        latitudeDelta: 0.001,
                        longitudeDelta: 0.0421,
                      }}>
                      <Marker
                        key={1}
                        coordinate={{
                          latitude: 25.249167,
                          longitude: 55.352095,
                          latitudeDelta: 0.001,
                          longitudeDelta: 0.0421,
                        }}
                        title={'Autostrad Rent A Car'}
                        description={
                          'Autostrad Rent A Car, Dubai International Airport - Terminal 1 Arrival'
                        }
                      />
                    </MapView>
                  </View>

                  <View style={styles.textContainer}>
                    <Text style={styles.text}>{item?.discription}</Text>
                  </View>
                  <View style={styles.textContainer}>
                    <Text style={styles.daytext}>
                      {item?.day}:<Text style={styles.span}> {item?.time}</Text>
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.more}>
                    <Text
                      style={{
                        color: 'white',
                        fontFamily: AppFonts.RubikMedium,
                      }}>
                      Read More{' '}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          }}
        />
           <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11,
            }}>
            <Text style={styles.heading}>FAQs</Text>
            {/* <View>
      <Text style={{borderBottomWidth: 1, borderBottomColor:AppColors.blue, fontSize: 14,color:AppColors.blue,fontWeight:600}}>View All</Text>
    </View> */}
            <TouchableOpacity onPress={() => navigation.navigate('FaqScreen')}>
              <Text
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: AppColors.blue,
                  fontSize: 14,
                  color: AppColors.blue,
                  fontWeight: '600',
                }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contentContainer}>
            <FaqScreen/>
          </View>
      </ScrollView>
      <BottomTab isSelectedTitle={'Home'} />
    </View>
  );
};

export default TermsandConditions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'red',
    // marginTop: 10,
  },

  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    // marginBottom:20,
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
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  main: {
    alignSelf: 'center',
    // marginVertical: 8,
  },
  maintext: {
    fontSize: 16,
    fontFamily: AppFonts.RubikSemiBold,

    color: '#1B3D6B',
    // textAlign: 'center',
  },
  titleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  normaltext: {
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,

    color: '#212529',
  },
  scrollViewContainer: {
    paddingBottom: 100,
  },
  linkText: {
    color: '#349FD8',
    textDecorationLine: 'underline',
  },
  mapContainer: {
    width: width * 0.96,

    backgroundColor: AppColors.FullWhite,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: AppColors.Line,
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    marginLeft: 10,
    height: height * 0.35,
  },
  //   textContainer: {
  //     marginTop: 15,
  //   },
  locationtext: {
    fontWeight: '500',
    fontSize: 12,
    color: AppColors.Tab,
  },
  maplocation: {
    width: 19,
    height: 24,
    resizeMode: 'contain',
  },
  message: {
    width: 24,
    height: 14,
    resizeMode: 'contain',
  },
  call: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  days: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  Basemap: {
    width: '100%',
    height: 156,
    borderRadius: 6,
    marginTop: 8,
    overflow: 'hidden',
  },
  more: {
    backgroundColor: '#349FD8',
    borderRadius: 50,
    marginTop: 10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    flexDirection: 'row',
    alignSelf: 'center',
    marginBottom: 120,
  },
  feature: {
    backgroundColor: '#349FD8',
    borderBottomRightRadius: 50,
    borderBottomLeftRadius: 50,
    marginTop: -10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
  },
  moreText: {
    color: AppColors.white,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  text: {
    fontSize: 12,
    color: '#000000',

    fontFamily: AppFonts.RubikMedium,
  },
  daytext: {
    fontFamily: AppFonts.RubikRegular,
    color: AppColors.Tab,
    fontSize: 12,
  },
  contentContainer: {
    marginTop: 11,
    // marginRight:10,
    marginHorizontal: 8,
    
    backgroundColor: 'white',
    borderRadius: 12,
    borderColor: '#E7E7E9',
    borderWidth: 1,
    elevation: 1,
  },
  heading: {
    fontFamily: AppFonts.RubikBold,

    fontSize: 16,
    color: '#1B3D6B',
    marginTop:10
  },
});
