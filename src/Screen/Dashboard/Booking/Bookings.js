// import { StyleSheet, Text, View,TouchableOpacity, Image } from 'react-native'
// import React, { useState } from 'react'
// import AppColors from '../../../Constant/AppColors'
// import AppImage from '../../../Constant/AppImage'

// const Booking = () => {
  
//    const [isActiveTab,setIsActiveTab]=useState(1)
//   return (
//     <View style={{flex:1,alignSelf:'center'}}>
    
//         <View style={{height:35,width:347,backgroundColor:AppColors.Blue,flexDirection:'row',padding:10,borderRadius:20,alignItems:'center',justifyContent:'space-between'}}>  
//       <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:105,backgroundColor:isActiveTab==1?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//       <Text style={[styles.text,{color:isActiveTab==1?'black':'white'}]}>Resident UAE</Text>
//     </TouchableOpacity>
//     <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:105,backgroundColor:isActiveTab==2?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//     <Text style={[styles.text,{color:isActiveTab==2?'black':'white'}]}>GCC National</Text>
//     </TouchableOpacity>
//     <TouchableOpacity onPress={()=>setIsActiveTab(3)} style={{width:105,backgroundColor:isActiveTab==3?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//     <Text style={[styles.text,{color:isActiveTab==3?'black':'white'}]}>Other National</Text> 
//     </TouchableOpacity>
// </View>
// <View style={{flexDirection:'row', margin:20,width:'100%'}} >
//       <View style={styles.textWrapper}>
//             <Text style={styles.text}>Add Home country Driving License</Text>
//           </View>
//           <View style={{}}>
//           <Image
//             source={AppImage.caret}
//             style={styles.caretImage}
//             resizeMode="contain"
//           />
//           </View>

//         </View>
//         </View>  
          
             
//   )
// }

// export default Booking

// const styles = StyleSheet.create({
//   text:{
   
//     fontWeight:'600',
//     fontSize:12
//   },
//   textWrapper: {
   
//     flexDirection:'row'
//   },
//   caretImage:{
//     width:12,
//     height:8,
//     top:5,
    
    

  
//   }
  
// })

 import React from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Image,
} from 'react-native';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';
import AppColors from '../../../Constant/AppColors';
import BottomTab from '../../../Components/BottomTab';


const data = [
  {id: '1', title: 'Upcoming Reservations',nav:"UpcomingReservation"},
  {id: '2', title: 'Current Reservations',nav:'CurrentReservation'},
  {id: '3', title: 'Past Reservations',nav:'PastReservation'},
  {id: '4', title: 'Cancelled Reservations',nav:'CancelledReservation'},

  
];

const  Bookings = ({navigation}) => {
  const renderItem = ({item}) => (
    <TouchableOpacity style={styles.item} onPress={()=>navigation.navigate(item.nav)}>
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() =>
          //  navigation.goBack()
          navigation?.replace("MyDrawer")
           }>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />
            <BottomTab isSelectedTitle={'Home'} />

    </View>
  );
};
export default  Bookings;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    marginTop: 10,
  },
  item: {
    backgroundColor: '#FFFFFF',
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    marginHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7E7E9',
  },
  title: {
    fontSize: 14,
    color: '#000000',
    fontFamily: AppFonts.MontserratSemiBold,
    textAlign: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom:20,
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




