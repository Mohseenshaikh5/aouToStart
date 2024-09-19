import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';

import { useNavigation } from '@react-navigation/native';
import BottomTab from '../../Components/BottomTab';

const cars = [
  {
    id: '1',
    name: 'Mitsubishi Attrage',
    price: '2100 / Month (VAT Excl)',
    image: AppImage.Blog1, 
    ac: true,
    transmission: 'Auto',
    seats: 5,
  },
  {
    id: '2',
    name: 'Toyota Fortuner',
    price: '2500 / Month (VAT Excl)',
    image: AppImage.Blog1, 
    ac: true,
    transmission: 'Auto',
    seats: 7,
  },
  {
    id: '2',
    name: 'Toyota Fortuner',
    price: '2500 / Month (VAT Excl)',
    image: AppImage.Blog1, 
    ac: true,
    transmission: 'Auto',
    seats: 7,
  },
  // Add more car objects as needed
];


const App = () => {
    const navigation =useNavigation()
    const CarItem = ({ car }) => (
        <View style={styles.carCard}>
          <Image source={ car.image } style={styles.carImage} />
         
        
          <Text  style={styles.featureIcontext}>12.01.2024</Text>
          <Text style={styles.carPrice}>Electrifying Travel: The UAE's Shift to Sustainable Rental Cars</Text>
      
          <TouchableOpacity style={styles.more}
        onPress={()=>navigation.navigate("DetailedBlog")}
            >
            <Text style={styles.moreText}> View More Details</Text>
          </TouchableOpacity>
        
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
          <Text style={styles.carName}>All  Blogs</Text>

      <FlatList
        // horizontal
        data={cars}
        renderItem={({ item }) => <CarItem car={item} />}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
        ListFooterComponent={()=><View style={{padding:40}}/>}
      // ListHeaderComponent={()=><View style={{paddingLeft:10}}></View>}
      // ListFooterComponent={()=><View style={{paddingRight:10}}></View>}
      />
      {/* <FlatList
        horizontal
        data={cars}
        renderItem={({ item }) => <CarItem car={item} />}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
        ListHeaderComponent={()=><View style={{paddingLeft:10}}></View>}
        ListFooterComponent={()=><View style={{paddingRight:10}}></View>}
      /> */}
    </ScrollView>
    <BottomTab />

    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7E7E9',
 
   
   
  },
  flatList: {
  
   
   
  },
  carCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 5,
   
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 5,
    marginBottom:10,
   
    marginHorizontal:20
    // marginVertical:10
  },
  carImage: {
    width: "100%",
    height: 184,
 resizeMode:"stretch",
   
  },
  carName: {
    fontSize: 16,
  fontFamily:AppFonts.RubikSemiBold,
    marginVertical: 5,
    color:"#1B3D6B",
    textAlign:"center"
  },
  carPrice: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily:AppFonts.RubikSemiBold,
    marginTop:3,
    marginLeft:15,
    marginRight:10
  },
  carInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignSelf:"center"
  },
  featureContainer: {
    alignItems: 'center',
    paddingHorizontal:15
    
  },
  featureIcon: {
    width: 30,
    height: 30,
    marginBottom: 5,
  },
  enquireButton: {
    backgroundColor: '#1F366C',
    height:30,
    borderRadius: 50,
    marginTop: 10,
     alignItems:"center",
    justifyContent:"flex-end",
    paddingHorizontal:10,
    flexDirection:"row",
    alignItems:"center",
    width:"70%"

  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily:AppFonts.RubikMedium

  },
  more: {
    backgroundColor: '#349FD8',
    borderRadius: 50,
    marginTop: 10,
    height:30,
    alignItems:"center",
    justifyContent:"center",
    width:"70%",
    alignSelf:"center"
  },
  moreText: {
    color: AppColors.white,
    textAlign: 'center',
    fontSize: 10,
    fontFamily:AppFonts.RubikMedium

  },
  featureIcontext:{
    color: AppColors.Tab,
    
    fontSize: 12,
    fontFamily:AppFonts.RubikMedium,
    marginTop:5,
    marginLeft:15
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom:10,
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

export default App;
