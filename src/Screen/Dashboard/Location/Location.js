import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native'; // Import useNavigation hook
import AppImage from '../../../Constant/AppImage';
import AppColors from '../../../Constant/AppColors';
import MapView, {Marker} from 'react-native-maps';
import BottomTab from '../../../Components/BottomTab';
const { width, height } = Dimensions.get('window');  //    const navigation = useNavigation(); // Get the navigation object

const Location = () => {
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
    <View style={styles.Container}>
      <View style={styles.row}>
        <TouchableOpacity
          // onPress={() => {
          //   navigation.goBack();
          onPress={()=>{
            navigation.replace("MyDrawer")
          }}>
          <Image source={AppImage.back} style={styles.arrow} />
        </TouchableOpacity>
        <View style={styles.searchContainer}>
          <TextInput style={styles.searchInput} placeholder="Search Location" />
          <Image source={AppImage.searchbar} style={styles.searchIcon} />
        </View>
      </View>
      <FlatList
        data={Gmap}
        renderItem={({item}) => {
          return (
            <TouchableOpacity
              style={styles.mapContainer}
              onPress={() => navigation.navigate('LocationDetailsScreen')}>
              <View style={styles.textContainer}>
                <Text style={styles.heading}>{item?.title}</Text>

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
              </View>
            </TouchableOpacity>
          );
        }}
      />
      {/* <TouchableOpacity
        style={styles.mapContainer}
        onPress={() => navigation.navigate('LocationDetailsScreen')}
      >
        <View style={styles.textContainer}>
          <Text style={styles.heading}>Dubai International Airport - Terminal 1 Arrival</Text>
          
      
          <View        style={styles.Basemap}>
          <MapView
     style={{height:'100%',width:'100%'}}
  initialRegion={{
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  }}
/>
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.text}>Dubai Airport Arrival, Dubai, United Arab Emirates</Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.daytext}>
              Sunday to Saturday:<Text style={styles.span}> Open 24/7</Text>
            </Text>
          </View>
        </View>
      </TouchableOpacity> */}
      {/* <BottomTab/> */}
    </View>
  );
};

export default Location;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 10,
    backgroundColor: AppColors.offwhite,
    // backgroundColor: 'red',
    // padding: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  arrow: {
    width: 17,
    height: 15,
    marginRight: 17, // Space between the arrow and the search input
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 50,
    // paddingHorizontal: 10,
    backgroundColor: AppColors.FullWhite,
    width:'85%',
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
    fontWeight: '600',
    fontSize: 16,
    color: AppColors.Tab,
  },
  Basemap: {
    width: width *0.8,
    height: 156,
    borderRadius: 6,
    marginTop: 8,
    overflow: 'hidden',
  },
  text: {
    fontWeight: '600',
    fontSize: 14,
    color: AppColors.Tab,
  },
  daytext: {
    fontWeight: '500',
    fontSize: 14,
    color: AppColors.Tab,
  },
  span: {
    fontWeight: '600',
    fontSize: 14,
    color: AppColors.Tab,
  },
  mapContainer: {
    // width: 335,
    // height: 280,
    backgroundColor: AppColors.FullWhite,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: AppColors.Line,
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
   
    alignItems:"center",
    justifyContent:"center",
width:"90%"
    // marginHorizontal:20
  },
  textContainer: {
    marginTop: 8,
  },
});
