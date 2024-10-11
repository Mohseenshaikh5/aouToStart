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
  
  const TopLandmarDetails = () => {
    const navigation = useNavigation();
    const Gmap = [
      {
        title: 'Dubai International Airport - Terminal 1 Arrival',
        discription: 'Dubai Airport Arrival, Dubai, United Arab Emirates',
        day: 'Sunday to Saturday',
        time: 'Open 24/7',
      },
    //   {
    //     title: 'Dubai International Airport - Terminal 1 Arrival',
    //     discription: 'Dubai Airport Arrival, Dubai, United Arab Emirates',
    //     day: 'Sunday to Saturday',
    //     time: 'Open 24/7',
    //   },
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
            <Text style={styles.maintext}>Rent a Car near Burj Khalifah </Text>
          </View>
  
       
        
        
   
         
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
                      <Text style={[styles.text,{marginTop:10}]}>
                      Al Maktoum International Airport (DWC) - Meet & Greet
                      </Text>
                    </View>
                  

                    <View style={styles.textContainer}>
                      <Text style={styles.daytext}>

                      Car Parking, Al Maktoum International Airport, Dubai, UAE.
                      </Text>
                    </View>
                    <Text style={styles.text}>
                      All Week: 11:00 to 22:00
                      </Text>
                      <Text style={styles.text}>
                      Mobile No.
                      </Text>
                      <View style={styles.textContainer}>
                      <Text style={styles.daytext}>

                      +971 505358214
                      </Text>
                    </View>
                    <Text style={styles.text}>
                    Email                      </Text>
                      <View style={styles.textContainer}>
                      <Text style={styles.daytext}>

                      dubaisouth@autostrad.com,jimbo.salva@autostrad.com
                      </Text>
                    </View>
                    
                  </View>
                </TouchableOpacity>
              );
            }}
          />
     
     <TouchableOpacity
            style={[styles.mapContainer, {height: 170}]}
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
              <View style={[styles.Basemap, {height: 53}]}>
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
  
              <TouchableOpacity
                style={styles.more}
                onPress={() => navigation.navigate('TopLandmark')}>
                <Text style={{color: 'white', fontFamily: AppFonts.RubikMedium}}>
                  See Now
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </ScrollView>
        <BottomTab isSelectedTitle={'Home'} />
      </View>
    );
  };
  
  export default TopLandmarDetails;
  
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
      height: height * 0.42,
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
      marginTop: 10,
    },
  });
  