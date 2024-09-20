import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppFonts from '../../Constant/AppFonts'
import AppImage from '../../Constant/AppImage'
import LeasingData from '../Dashboard/Leasing/LeasingData'
import { CorporateLeasingFleetManagementData } from '../../Components/Data'
import DrivingLicense from './DrivingLicense'
import PickupReturn from './PickupReturn'
import BottomTab from '../../Components/BottomTab'

const PrivacyPolicy = ({navigation}) => {
  return (
  
    <View style={styles.container}>
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={() => navigation.navigate('Companyandlegal')}>
        <Image source={AppImage.back} style={styles.icon} />
      </TouchableOpacity>

      <Image source={AppImage.autostradlogo} style={styles.iconn} />
      <Image source={AppImage.homemessage} style={styles.iconm} />
    </View>
    <ScrollView contentContainerStyle={[styles.scrollViewContainer]}
     showsVerticalScrollIndicator={false}>
    <View style={styles.main}><Text style={styles.maintext}>Terms and conditions</Text></View>
<View style={{marginLeft:15}}>
  <Text style={[styles.normaltext,{flex:1}]}>This reservation confirmation is subject to the following terms and conditions. The customer acknowledges having read and understood these Terms and agrees to be bound by them.</Text>
  </View>
<View>
<LeasingData item={CorporateLeasingFleetManagementData[4]}/>

<LeasingData item={CorporateLeasingFleetManagementData[5]}/>

<LeasingData item={CorporateLeasingFleetManagementData[6]}/>
</View>

 <DrivingLicense/>
 <PickupReturn/>
{/* </View> */}
</ScrollView>
<BottomTab isSelectedTitle={'Home'} />
    </View>
   
  )
}

export default PrivacyPolicy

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
  main:{
    alignSelf:'center',
    marginVertical: 8,
  },
  maintext:{
fontSize: 14,
fontFamily: AppFonts.RubikMedium,    
fontWeight:'700',
color:'#1B3D6B',
// textAlign: 'center',
  },

scrollViewContainer: {
  paddingBottom:220
},
normaltext:{
  fontSize:12,
  fontWeight:'500',
  color:'#212529',
},

})