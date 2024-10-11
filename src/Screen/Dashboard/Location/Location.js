// import {
//   Dimensions,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import React from 'react';
// import {useNavigation} from '@react-navigation/native'; // Import useNavigation hook
// import AppImage from '../../../Constant/AppImage';
// import AppColors from '../../../Constant/AppColors';
// import MapView, {Marker} from 'react-native-maps';
// import BottomTab from '../../../Components/BottomTab';
// const { width, height } = Dimensions.get('window');  //    const navigation = useNavigation(); // Get the navigation object

// const Location = () => {
//   const navigation = useNavigation();
//   const Gmap = [
//     {
//       title: 'Dubai International Airport - Terminal 1 Arrival',
//       discription: 'Dubai Airport Arrival, Dubai, United Arab Emirates',
//       day: 'Sunday to Saturday',
//       time: 'Open 24/7',
//     },
//     {
//       title: 'Dubai International Airport - Terminal 1 Arrival',
//       discription: 'Dubai Airport Arrival, Dubai, United Arab Emirates',
//       day: 'Sunday to Saturday',
//       time: 'Open 24/7',
//     },
//   ];
//   return (
//     <View style={styles.Container}>
//       <View style={styles.row}>
//         <TouchableOpacity
//           // onPress={() => {
//           //   navigation.goBack();
//           onPress={()=>{
//             navigation.replace("MyDrawer")
//           }}>
//           <Image source={AppImage.back} style={styles.arrow} />
//         </TouchableOpacity>
//         <View style={styles.searchContainer}>
//           <TextInput style={styles.searchInput} placeholder="Search Location" />
          
//           <Image source={AppImage.Filtter} style={styles.FiltterIcon} />
//           <Image source={AppImage.searchbar} style={styles.searchIcon} />
//         </View>
//       </View>
//       <FlatList
//         data={Gmap}
//         renderItem={({item}) => {
//           return (
//             <TouchableOpacity
//               style={styles.mapContainer}
//               onPress={() => navigation.navigate('LocationDetailsScreen')}>
//               <View style={styles.textContainer}>
//                 <Text style={styles.heading}>{item?.title}</Text>

//                 {/* <Image 
//               source={AppImage.Basemap}
//               style={styles.Basemap}
//             /> */}
//                 <View style={styles.Basemap}>
//                   <MapView
//                     style={{height: '100%', width: '100%'}}
//                     initialRegion={{
//                       latitude: 25.249167,
//                       longitude: 55.352095,
//                       latitudeDelta: 0.001,
//                       longitudeDelta: 0.0421,
//                     }}>
//                     <Marker
//                       key={1}
//                       coordinate={{
//                         latitude: 25.249167,
//                         longitude: 55.352095,
//                         latitudeDelta: 0.001,
//                         longitudeDelta: 0.0421,
//                       }}
//                       title={'Autostrad Rent A Car'}
//                       description={
//                         'Autostrad Rent A Car, Dubai International Airport - Terminal 1 Arrival'
//                       }
//                     />
//                   </MapView>
//                 </View>

//                 <View style={styles.textContainer}>
//                   <Text style={styles.text}>{item?.discription}</Text>
//                 </View>
//                 <View style={styles.textContainer}>
//                   <Text style={styles.daytext}>
//                     {item?.day}:<Text style={styles.span}> {item?.time}</Text>
//                   </Text>
//                 </View>
//               </View>
//             </TouchableOpacity>
//           );
//         }}
//       />
//       {/* <TouchableOpacity
//         style={styles.mapContainer}
//         onPress={() => navigation.navigate('LocationDetailsScreen')}
//       >
//         <View style={styles.textContainer}>
//           <Text style={styles.heading}>Dubai International Airport - Terminal 1 Arrival</Text>
          
      
//           <View        style={styles.Basemap}>
//           <MapView
//      style={{height:'100%',width:'100%'}}
//   initialRegion={{
//     latitude: 37.78825,
//     longitude: -122.4324,
//     latitudeDelta: 0.0922,
//     longitudeDelta: 0.0421,
//   }}
// />
//           </View>
          
//           <View style={styles.textContainer}>
//             <Text style={styles.text}>Dubai Airport Arrival, Dubai, United Arab Emirates</Text>
//           </View>
//           <View style={styles.textContainer}>
//             <Text style={styles.daytext}>
//               Sunday to Saturday:<Text style={styles.span}> Open 24/7</Text>
//             </Text>
//           </View>
//         </View>
//       </TouchableOpacity> */}
//       {/* <BottomTab/> */}
//     </View>
//   );
// };

// export default Location;

// const styles = StyleSheet.create({
//   Container: {
//     flex: 1,
//     marginTop: 10,
//     backgroundColor: AppColors.offwhite,
//     // backgroundColor: 'red',
//     // padding: 10,
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginHorizontal: 20,
//   },
//   arrow: {
//     width: 17,
//     height: 15,
//     marginRight: 17, // Space between the arrow and the search input
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 50,
//     // paddingHorizontal: 10,
//     backgroundColor: AppColors.FullWhite,
//     width:'85%',
//   },
//   searchInput: {
//     flex: 1,
//     height: 35,
//   },
//   searchIcon: {
//     width: 19,
//     height: 20,
//     marginRight: 10,
//     resizeMode:'contain'
//   },
//   FiltterIcon:{
//     width: 20,
//     height: 18,
//      resizeMode:'contain',
//      marginRight: 8,
//   },
//   heading: {
//     fontWeight: '600',
//     fontSize: 16,
//     color: AppColors.Tab,
//   },
//   Basemap: {
//     width: width *0.8,
//     height: 156,
//     borderRadius: 6,
//     marginTop: 8,
//     overflow: 'hidden',
//   },
//   text: {
//     fontWeight: '600',
//     fontSize: 14,
//     color: AppColors.Tab,
//   },
//   daytext: {
//     fontWeight: '500',
//     fontSize: 14,
//     color: AppColors.Tab,
//   },
//   span: {
//     fontWeight: '600',
//     fontSize: 14,
//     color: AppColors.Tab,
//   },
//   mapContainer: {
//     // width: 335,
//     // height: 280,
//     backgroundColor: AppColors.FullWhite,
//     alignSelf: 'center',
//     borderWidth: 1,
//     borderColor: AppColors.Line,
//     borderRadius: 12,
//     padding: 10,
//     marginTop: 10,
   
//     alignItems:"center",
//     justifyContent:"center",
// width:"90%"
//     // marginHorizontal:20
//   },
//   textContainer: {
//     marginTop: 8,
//   },
// });
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,   // Import Modal
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native'; 
import AppImage from '../../../Constant/AppImage';
import AppColors from '../../../Constant/AppColors';
import MapView, { Marker } from 'react-native-maps';
import AppFonts from '../../../Constant/AppFonts';
const filterdata = [
  { id: '1', image1: AppImage.Rectangle, text: 'All UAE' },
  { id: '2', image1: AppImage.Rectangle,  text: 'Dubai' },
  { id: '3', image1: AppImage.Rectangle,  text: 'Abu Dhabi' },
  { id: '4', image1: AppImage.Rectangle,  text: 'Sharjha' },
  { id: '5', image1: AppImage.Rectangle,  text: 'Al Ain' },
  { id: '6', image1: AppImage.Rectangle,  text: 'Al Ruwais' },
  { id: '7', image1: AppImage.Rectangle,  text: 'Fujairah' },
  { id: '8', image1: AppImage.Rectangle,  text: 'Ras Al Khaimah' },
]
const { width, height } = Dimensions.get('window');

const Location = () => {
  const navigation = useNavigation();
  const [selectedId, setSelectedId] = useState(null);
  // Modal visibility state
  const [modalVisible, setModalVisible] = useState(false);
  const handleSelect = (id) => {
    setSelectedId(id); // Select one item at a time
  };

  const handleClearSelection = () => {
    setSelectedId(null); // Clear selection when "Clear" is pressed
  };
  const renderFilterItem = ({ item,index}) => (
    <View style={{flex:1}}>
    
      <View style={styles.filterItem}>

        <View style={styles.rectangleContainer}>
          {/* Rectangle Image */}
          <TouchableOpacity onPress={() => handleSelect(item.id)}>
          <Image source={item.image1} style={styles.img} />
          {/* Conditionally render the checkmark inside the rectangle if selected */}
          {selectedId === item.id && <Image source={AppImage.checkTick} style={styles.checkTick} />}
        
        </TouchableOpacity>
        </View>
      <View style={{flexDirection:'row',gap:10 ,
    alignItems: 'center',}}>
        {/* <Image source={item.image2} style={styles.car} /> */}
       
        <Text style={selectedId === item.id ? styles.selectedText : styles.text}>{item.text}</Text>
        {/* <Text>{item.text}</Text> */}
        </View>
      </View>

      {/* Red line below the item */}
      {/* <View style={{ height: 1, width: '100%', backgroundColor: '#E7E7E9', marginTop: 10}} /> */}
      {index !== filterdata.length - 1 && (
      <View style={{ height: 1, width: '100%', backgroundColor: '#E7E7E9', marginTop: 10 }} />
    )}
  
    </View>
  );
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
        <TouchableOpacity onPress={() => navigation.replace("MyDrawer")}>
          <Image source={AppImage.back} style={styles.arrow} />
        </TouchableOpacity>
        <View style={styles.searchContainer}>
          <TextInput style={styles.searchInput} placeholder="Search Location" />
          
          {/* Trigger modal on Filtter image press */}
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Image source={AppImage.Filtter} style={styles.FiltterIcon} />
          </TouchableOpacity>

          <Image source={AppImage.searchbar} style={styles.searchIcon} />
        </View>
      </View>

      {/* Modal for Filter Options */}
      <Modal
        visible={modalVisible}
        transparent={true}
        // animationType="none"
        onRequestClose={() => setModalVisible(false)} // Close modal on request
      >
        
        
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
          {/* <Filtercomp navigation={navigation} />  */}
          <View style={styles.container}>
        <View style={[styles.header,{}]}>
          <Text style={styles.headerTitle}>Filters</Text>
          <TouchableOpacity style={[styles.clearAll,{}]} onPress={handleClearSelection}>
            <Text style={styles.clearAllText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filterdata}
        renderItem={renderFilterItem}
        keyExtractor={(item) => item.id}
        extraData={selectedId} // ensures FlatList re-renders when selectedId changes
      />
        <View style={styles.footer}>
        {/* <TouchableOpacity
          style={styles.closeButton}
        
          onPress={() => navigation.navigate('Location')}>
  
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity> */}
        <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>

          
          </View>
        </View>
      </Modal>

      <FlatList
        data={Gmap}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              style={styles.mapContainer}
              onPress={() => navigation.navigate('LocationDetailsScreen')}>
              <View style={styles.textContainer}>
                <Text style={styles.heading}>{item?.title}</Text>
                <View style={styles.Basemap}>
                  <MapView
                    style={{ height: '100%', width: '100%' }}
                    initialRegion={{
                      latitude: 25.249167,
                      longitude: 55.352095,
                      latitudeDelta: 0.001,
                      longitudeDelta: 0.0421,
                    }}>
                    <Marker
                      coordinate={{
                        latitude: 25.249167,
                        longitude: 55.352095,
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
    </View>
  );
};

export default Location;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 10,
    backgroundColor: AppColors.offwhite,
  },
  // overlay: {
  //   // flex: 1,
  //   backgroundColor: 'rgba(0, 0, 0, 0.5)', // semi-transparent background
  //   // justifyContent: 'center',
  //   // alignItems: 'center',
  //   // padding: 20, // increase padding for more transparent area
  // // },
 
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  arrow: {
    width: 17,
    height: 15,
    marginRight: 17,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 50,
    backgroundColor: AppColors.FullWhite,
    width: '85%',
  },
  searchInput: {
    flex: 1,
    height: 35,
  },
  searchIcon: {
    width: 19,
    height: 20,
    marginRight: 10,
    resizeMode: 'contain',
  },
  FiltterIcon: {
    width: 20,
    height: 18,
    resizeMode: 'contain',
    marginRight: 8,
  },
  heading: {
    fontWeight: '600',
    fontSize: 16,
    color: AppColors.Tab,
  },
  Basemap: {
    width: width * 0.8,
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
    backgroundColor: AppColors.FullWhite,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: AppColors.Line,
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
    width: "90%",
  },
  textContainer: {
    marginTop: 8,
  },
  modalContainer: {
     flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
   
  },
  modalBox: {
    width: '100%',
     height:'55%',
    backgroundColor: AppColors.FullWhite,
     padding: 4,
    
    
    
  },
 

  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: AppColors.Tab,
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: AppColors.FullWhite,
    fontWeight: '600',
  },
  //
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
   
  },
  headerTitle: {
    fontSize: 12,
    color: '#000000',
    fontFamily: AppFonts.RubikMedium,

  },
  clearAll: {
    justifyContent: 'center',
  },
  clearAllText: {
    fontSize: 12,
    color: '#FF0101',
    fontFamily: AppFonts.RubikMedium,
  },
  img: {
    height: 18, // Adjust the size of the rectangle
    width: 18,
    resizeMode: 'contain',
  },
  car: {
    height: 16,
    width: 31,
    resizeMode: 'contain',
  },
  filterItem: {
    flexDirection: 'row',
    gap: 15,
     marginLeft:30,
    marginTop: 10,
    alignItems: 'center',
    
  },
  rectangleContainer: {
    position: 'relative', // To allow positioning of the checkmark over the rectangle
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkTick: {
    position: 'absolute', // Position checkmark inside the rectangle
    height: 22,
    width: 18,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 12,
    color: '#000000',
    fontWeight:'500',
    fontFamily: AppFonts.RubikRegular,
  },
  selectedText: {
    fontSize: 12,
    color: '#000000',
    fontWeight:'700',
    fontFamily: AppFonts.RubikRegular,
  },
  // rectangleContainer: {
  //   position: 'relative', // To allow positioning of the checkmark over the rectangle
  //   justifyContent: 'center',
  //   alignItems: 'center',
   
  // },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  
  },
  closeButton: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: '45%',
    height: 30,
    borderWidth:1,
    borderColor:'#E7E7E9',
    
  },
  closeButtonText: {
    fontSize: 12,
    color: '#000',
    fontFamily: AppFonts.RubikMedium,
    
  },
  applyButton: {
    backgroundColor: '#349FD8',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: '45%',
    height: 30,
    marginLeft:35
    
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  container: {
    width: '100%',
  },


});
