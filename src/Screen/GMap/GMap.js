// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import MapView from 'react-native-maps'

// const GMap = () => {
//   return (
//     <View style={{flex:1}}>


//       <MapView
//      style={{height:200,width:200}}
//   initialRegion={{
//     latitude: 37.78825,
//     longitude: -122.4324,
//     latitudeDelta: 0.0922,
//     longitudeDelta: 0.0421,
//   }}
// />
//     </View>
//   )
// }

// export default GMap

// const styles = StyleSheet.create({})
import { Image, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import AppImage from '../../Constant/AppImage'
import AppColors from '../../Constant/AppColors'

const GMap = () => {
  return (
    <View style={styles.Container}>
      <View style={styles.row}>
        <Image
          source={AppImage.leftarrow}
          style={styles.arrow}
        />
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Location"
            // placeholderTextColor="#999"
          />
          <Image
            source={AppImage.searchbar}  
            style={styles.searchIcon}
          />
        </View>
       
      </View>
    
      <View style={styles.mapContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.heading}>Dubai International Airport - Terminal 1 Arrival</Text>
          
          <Image source={AppImage.Basemap}
          style={styles.Basemap}
          />
          
          <View style={styles.textContainer}>
          <Text style={styles.text}>Dubai Airport Arrival, Dubai, United Arab Emirates</Text>
          <View/>
          <View style={styles.textContainer} >
          <Text style={styles.daytext}>Sunday to Saturday:<Text style={styles.span}> Open 24/7</Text></Text>
          </View>
        </View>
        </View>
     </View>
    </View>
  )
}

export default GMap

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 10,
    padding: 10,
    // backgroundColor: 'red',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center'
  },
  arrow: {
    width: 17,
    height: 15,
    marginRight:17, // Space between the arrow and the search input
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // flex: 1, // Takes up the remaining space
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal:10,
    backgroundColor:AppColors.FullWhite,
    width:298 
  },
  searchInput: {
    flex: 1,
    height: 35,
  },
  searchIcon: {
    width: 19,
    height: 20,
    marginRight:10,
   // Space between the input field and the search icon
  },
  heading:{
fontWeight:'600',
fontSize:14,
color:AppColors.Tab,
  },
  Basemap:{
    width:311,
    height:156,
    borderRadius:6,
    marginTop:8
  },
  text:{
    fontWeight:'600',
   fontSize:12,
   color:AppColors.Tab,
  },
  daytext:{
    fontWeight:'500',
    fontSize:12,
    color:AppColors.Tab,
  },
  span:{
    fontWeight:'600',
    fontSize:12,
    color:AppColors.Tab,
  },
  mapContainer:{
    width:335,
    height:280,
    backgroundColor:AppColors.FullWhite,
    alignSelf:'center',
    borderWidth:1,
    borderColor:AppColors.Line,
    borderRadius:12,
    padding:10,
    marginTop:10,
  },
  textContainer:{
    marginTop:8
  }
})
