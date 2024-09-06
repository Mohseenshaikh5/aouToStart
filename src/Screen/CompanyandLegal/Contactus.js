import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import MapView from 'react-native-maps';
import BottomTab from '../../Components/BottomTab';
import AppFonts from '../../Constant/AppFonts';
const {width, height} = Dimensions.get('window'); //    const navigation = useNavigation(); // Get the navigation object

const LocationDetailsScreen = ({navigation}) => {
  return (
    <View style={styles.Container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>

      <View style={styles.mapContainer}>
        <View style={{}}>
          <Text style={styles.heading}>Autostrad Rent a Car</Text>

          {/* <Image 
            source={AppImage.Basemap}
            style={styles.Basemap}
          /> */}
          <View style={styles.Basemap}>
            <MapView
              style={{height: '100%', width: '100%'}}
              initialRegion={{
                latitude: 37.78825,
                longitude: -122.4324,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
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
          <View
            style={{
              height: 0.48,
              width: 244,
              backgroundColor: AppColors.Line,
              marginTop: 10,
              alignSelf: 'center',
            }}></View>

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

          <View
            style={{
              height: 0.48,
              width: 244,
              backgroundColor: AppColors.Line,
              marginTop: 15,
              alignSelf: 'center',
            }}></View>

          <View style={{marginTop: 9}}>
            <Text style={styles.text}>Toll Free:</Text>
          </View>
          <View
            style={{
              marginTop: 5,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.locationtext}>+971 566821494</Text>
            <View>
              <Image source={AppImage.call} style={styles.call} />
            </View>
          </View>
          <View style={{marginTop: 9}}>
            <Text style={styles.text}>Email</Text>
          </View>
          <View
            style={{
              marginTop: 5,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.locationtext}>dxbairport.T2@autostrad.com</Text>
            <View>
              <Image source={AppImage.emailicon} style={styles.message} />
            </View>
          </View>

          {/* <View style={styles.days}>
            <Text style={styles.daytext}>
              Opens - Sunday to Saturday : 24/7
            </Text>
          </View> */}
        </View>
      </View>
      {/* <BottomTab isSelectedTitle={'Location'} /> */}
    </View>
  );
};

export default LocationDetailsScreen;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 10,
    // padding: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    width: 17,
    height: 15,
    marginRight: 17, // Space between the arrow and the search input
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: AppColors.Line,
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal: 10,
    backgroundColor: AppColors.FullWhite,
    width: 298,
  },
  searchInput: {
    flex: 1,
    height: 35,
  },
  searchIcon: {
    width: 19,
    height: 20,
    marginRight: 10,
  },
  heading: {
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 14,
    color: '#1F366C',
    textAlign: 'center',
  },
  Basemap: {
    width: width * 0.8,
    height: 156,
    borderRadius: 6,
    marginTop: 8,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  text: {
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 12,
    color: AppColors.Tab,
    marginHorizontal:10
  },

  daytext: {
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
    color: AppColors.Tab,
  },
  span: {
    fontWeight: '600',
    fontSize: 12,
    color: AppColors.Tab,
  },
  mapContainer: {
    width: '90%',

    backgroundColor: AppColors.FullWhite,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: AppColors.Line,
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    shadowStyle: {
        shadowColor: '#000000', // Shadow color
        shadowOffset: { width: 0, height: 1 }, // X and Y offset of the shadow
        shadowOpacity: 0.15, // Shadow transparency (this is equivalent to #00000026)
        shadowRadius: 1, // How much the shadow spreads
      },
      elevation:1,
      paddingBottom:15,
      paddingTop:15
      
  },
  //   textContainer: {
  //     marginTop: 15,
  //   },
  locationtext: {
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
    color: AppColors.Tab,
    marginHorizontal:10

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

  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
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
