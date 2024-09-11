import { Dimensions, FlatList, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import AppImage from '../../../Constant/AppImage'; 
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack';
import AppColors from '../../../Constant/AppColors';
import AppFonts from '../../../Constant/AppFonts';
import LeasingData from './LeasingData';
import { CorporateLeasingFleetManagementData } from '../../../Components/Data';
import ImageCarousel from './ImageCarousel';
import BottomTab from '../../../Components/BottomTab';
 const {width,height}=Dimensions?.get('window')

const data=[
  {
  id:'1',
  image:AppImage.bus,
  text:'Yellow colour school buses with the name of the school on both sides.'
},
{
  id:'2',
  image:AppImage.surveillance,
  text:'A surveillance system with cameras inside and outside the bus to monitor safety of the children at all times with recording backup for up to 6 months'
},
{
  id:'3',
  image:AppImage.seat,
  text:'Seat belts with three points buckling system for added safety.'
},{
  id:'4',
  image:AppImage.exit,
  text:'All buses have an emergency exit and are equipped with hammers and knives to break the windows or cut the seat belts in case of emergencies.'
},
{
  id:'5',
  image:AppImage.door,
  text:'Doors sensors to ensure that the door doesn’t close while somebody is entering the bus'
},
{
  id:'6',
  image:AppImage.fire,
  text:'Fire detectors inside the engine to pre-emptively warn in case of a fire.'
},
]
const Logo=[
  {
  id: '1',
  image: AppImage.fule,
  text:'Full ITC specifications, drivers, fuel and a coordinator for each school to manage the buses and drivers'
},
{
  id: '2',
  image: AppImage.maintenance,
   text:'Regular bus maintenance including a major servicing after each term.'

},
{
  id: '3',
  image: AppImage.trip,
   text:'Daily check- ups for all buses before the first trip.'

},
{
  id: '4',
  image: AppImage.Sterilization,
  text:'Sterilization for all buses before and after any trip.'


},
{
  id: '5',
  image: AppImage.Replacement,
  text:'Replacement bus in-case of a breakdown and replacement driver in case the driver is sick.'

},
]


const BusesandCommercialVehicles = () => {
  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Image source={item.image} style={styles.icon} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.subtext}>{item.text}</Text>
      </View>
    </View>
  );
  const renderLogoItem = ({ item }) => (
    <View style={styles.LogoContainer}>
      <View>
      <Image
        source={item.image}
        style={styles.logoimage}
      />
      </View>
      <View style={{marginVertical:10}}>
        <Text style={styles.textlogo}>{item.text}</Text>
      </View>
</View>
  )


  return (
    <View style={{flex:1}}>
    <CustomeHeaderBack
      backgroundColor={AppColors.white}
      title={''}
      titleColor={AppColors.white}
      titlestyle={{ fontWeight: '600', fontSize: 16 }}
      rightBtn={
        <TouchableOpacity>
          <Image
            source={AppImage.Language}
            style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.shineblue }}
          />
        </TouchableOpacity>
      }
    />
    {/* <ScrollView> */}
    <ScrollView contentContainerStyle={[styles.scrollViewContainer]}>

    <View style={{ flex: 1,}}>
<View style={{alignSelf:'center'}}>
  <Text style={styles.mainheading}>Buses and Commercial Vehicles</Text>
</View>
<View style={{marginTop:8}}>
    <ImageBackground
      source={AppImage.bgbus} 
      style={styles.backgroundImage}
    >
      <View style={{paddingHorizontal:25}}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>School Buses Services</Text>
      </View>
      <View >
        <Text style={styles.normaltext}>Autostrad Rent A Car has been providing short & long term school bus rental leasing for prestigious schools in Abu Dhabi and Dubai. All our drivers are fully certified ensuring safety and care for school children and peace of mind for schools and parents.</Text>
      </View>
      <View style={{marginTop:8}}>
        <Text style={styles.normaltext}>
        We have a variety of Buses from top of the line brands to suit all your transport requirements. From the large 58 seater Ashok Leyland busses to the smaller 33 and 26 seater Rosa from Mitsubishi.
        </Text>
        </View>
      </View>
    </ImageBackground>
    </View>
    <View style={{alignSelf:'center',marginTop:8}}>
      <Text style={styles.subheading}>All our buses are equipped with these special features to ensure the safety of your child</Text>
      </View>
     
      <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
    
         <View style={{alignSelf:'center',marginTop:15}}>
      <Text style={styles.subheading}>End to End solutions we provide for school bus leasing</Text>
      </View>
      {/* <View style={{marginTop:8}}> 
      <ImageBackground
      source={AppImage.bgimg} 
      style={styles.backgroundImage}
    />
<FlatList
  data={Logo}
  renderItem={renderLogoItem}
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.id}
  horizontal
  contentContainerStyle={{ alignItems: 'center' }}
/>

    </View> */}<View style={{ marginTop: 8 }}>
  <ImageBackground
    source={AppImage.bgimg}
    style={styles.backgroundImagee}
  >
    <FlatList
    data={Logo}
    renderItem={renderLogoItem}
    showsHorizontalScrollIndicator={false}
    keyExtractor={(item) => item.id}
    horizontal
    contentContainerStyle={{ alignItems: 'center' }}
    style={styles.flatList}  // Ensure FlatList does not overlap with ImageBackground
  />
  
    {/* Additional content can be placed here if needed */}
  </ImageBackground>
</View>
<View>

<LeasingData item={CorporateLeasingFleetManagementData[3]}/> 
</View>
<ImageCarousel/>
     </View>
     </ScrollView>
     <BottomTab isSelectedTitle={"Home"}/>
</View>
    
   
  );
};

export default BusesandCommercialVehicles;

const styles = StyleSheet.create({

  mainheading:{
    fontSize: 16,
    color:'#1B3D6B',
    fontWeight:'700',
    fontFamily:AppFonts.RubikBold
  },
  backgroundImage: {
   
    width:'100%',
    height:311,
    resizeMode: 'contain', 
    justifyContent: 'center', 
     alignItems: 'center', 
  },
  backgroundImagee:{
    width:'100%',
    height:311,
    resizeMode: 'contain', 
    alignSelf:'center',
    marginBottom:8
    
  },
  textContainer: {
    alignSelf:'center',
    marginBottom:8
   
  },
  text: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  normaltext:{
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
  },
  subheading:{
    fontSize: 14,
    color:'#212529',
    
    fontWeight: '600',
  },

row: {
  flexDirection: 'row',
  alignItems: 'center', 
  paddingHorizontal:15, 
 
  marginTop:15
  
},
icon: {
  width: 55,
  height: 55,
  resizeMode: 'contain',
  
},
  subtext:{
    fontSize: 12,
    color: '#212529',
    fontWeight: '500',
  },
  LogoContainer:{
    width: width*0.45,
    //  height:height*0.25,
    
    height:200,
    backgroundColor:'#000000',
     padding: 8,
    borderRadius: 13,
    marginLeft:10,
    justifyContent:'center',
    alignItems:'center',
   
    
  },
  logoimage:{
    height:60,
    width:60,
    resizeMode:'contain'

  },
 
  textlogo:{
    color:AppColors.white,
    fontSize:12,
    fontWeight:'500',
    textAlign:'center'
  },
  flatList: {
    marginTop: 10,  
    
  },
  
  logoWrapper: {
    flex: 1,  // Ensure the wrapper takes full space of the ImageBackground
    justifyContent: 'center',  // Center vertically
    alignItems: 'center',  // Center horizontally
  },
 scrollViewContainer: {
  paddingBottom:150
},
});
