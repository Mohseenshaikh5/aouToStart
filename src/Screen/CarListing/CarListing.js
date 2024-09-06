import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';
import Drop from './Drop';
import { useNavigation } from '@react-navigation/native';

const cars = [
  {
    id: '1',
    name: 'Mitsubishi Attrage',
    price: '2100 / Month (VAT Excl)',
    image: AppImage.Carlistingcar, 
    ac: true,
    transmission: 'Auto',
    seats: 5,
  },
  {
    id: '2',
    name: 'Toyota Fortuner',
    price: '2500 / Month (VAT Excl)',
    image: AppImage.Carlistingcar, 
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
           <Text style={styles.carName}>{car.name}</Text>
          <Image source={ car.image } style={styles.carImage} />
         
          <View style={styles.carInfo}>
            <View style={styles.featureContainer}>
              <Image source={AppImage.Ac} style={{width:34,height:24,resizeMode:"contain"}} />
              <Text style={[styles.featureIcontext]}>{car.ac ? 'AC' : 'No AC'}</Text>
            </View>
            <View style={styles.featureContainer}>
              <Image source={AppImage.Auto} style={{width:26,height:24,resizeMode:"contain"}} />
              <Text  style={styles.featureIcontext}>{car.transmission}</Text>
            </View>
            <View style={styles.featureContainer}>
              <Image source={AppImage.Seat} style={{width:17,height:23,resizeMode:"contain"}} />
              <Text  style={styles.featureIcontext}>{car.seats} s</Text>
            </View>
          </View>
          <Text style={styles.carPrice}>{car.price}</Text>
      
          <TouchableOpacity style={styles.more} onPress={()=> navigation.navigate("CarDetails")} >
            <Text style={styles.moreText}>More Details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.enquireButton} onPress={()=> navigation.navigate("QuotationRequest")}>
            <Text style={styles.enquireText}>Enquire Now</Text>
            <Image source={AppImage.threerightarrow} style={{width:24,height:12,resizeMode:"contain",marginLeft:20}}></Image>
            <Image source={AppImage.rightarrowwhiteback} style={{width:30,height:20,resizeMode:"contain",marginLeft:20}}></Image>
      
          </TouchableOpacity>
        </View>
      );
  return ( 
  
     
    <View style={styles.container}>
           <Drop/>
          <ScrollView showsVerticalScrollIndicator={false}>
      <FlatList
        // horizontal
        data={cars}
        renderItem={({ item }) => <CarItem car={item} />}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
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
    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7E7E9',
    paddingHorizontal:20
   
   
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
    alignItems:"center",
    // marginVertical:10
  },
  carImage: {
    width: 250,
    height: 130,
    resizeMode: 'contain',
  },
  carName: {
    fontSize: 16,
  fontFamily:AppFonts.RubikSemiBold,
    marginVertical: 10,
    color:AppColors.Tab,
    textAlign:"center"
  },
  carPrice: {
    fontSize: 10,
    color: AppColors.Tab,
    fontFamily:AppFonts.RubikMedium,
    marginTop:5,
    textAlign:"center"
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
    backgroundColor: '#FFCE8B',
    
    borderRadius: 50,
    marginTop: 10,
    height:30,
    alignItems:"center",
    justifyContent:"center",
    width:"70%"
  },
  moreText: {
    color: AppColors.Tab,
    textAlign: 'center',
    fontSize: 10,
    fontFamily:AppFonts.RubikMedium

  },
  featureIcontext:{
    color: AppColors.Tab,
    textAlign: 'center',
    fontSize: 10,
    fontFamily:AppFonts.RubikMedium
  },

});

export default App;
