import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppImage from '../../Constant/AppImage'
import AppFonts from '../../Constant/AppFonts'
import LeasingData from '../Dashboard/Leasing/LeasingData'
import { CorporateLeasingFleetManagementData } from '../../Components/Data'
import MethodOfProcessing from './MethodOfProcessing'
import BottomTab from '../../Components/BottomTab'

const TermsandConditions = ({navigation}) => {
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

      <View style={styles.main}><Text style={styles.maintext}>Privacy Policy</Text></View>
      <View style={{marginLeft:15,marginTop:5}}>
      <Text style={styles.titleText}>Consent </Text>
      </View>
      <View style={{marginLeft:15,marginTop:3}}>
       <Text style={[styles.normaltext,{}]}>You hereby consent to our Privacy Policy and agree to its terms by using our website.
       This Application collects some Personal Data from its Users.</Text>
      </View >
      
      <View style={{}}>
      <Text style={[styles.titleText,{marginLeft:15}]}>Data Controller and Owner </Text>
      <View style={{marginLeft:15}}>
       <Text style={[styles.normaltext,{}]}>AUTOSTRAD INTERNATIONAL VEHICLE LEASING - SOLE PROPRIETORSHIP L.L.C, PO BOX 8279, United Arab Emirates,
          <Text onPress={()=>Linking.openURL('mailto:info@autostrad.com')} style={styles.linkText}>info@autostrad.com</Text>
         </Text>
      </View >
      <View><LeasingData item={CorporateLeasingFleetManagementData[7]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[8]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[9]}/>
      <MethodOfProcessing/>
      <LeasingData item={CorporateLeasingFleetManagementData[10]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[11]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[12]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[13]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[14]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[15]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[16]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[17]}/>
      <LeasingData item={CorporateLeasingFleetManagementData[18]}/>
      </View>
      </View>
      </ScrollView>
      <BottomTab isSelectedTitle={'Home'} />
      </View>
      
      
      

)}

export default TermsandConditions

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
  // marginVertical: 8,
},
maintext:{
fontSize: 14,
fontFamily:AppFonts.RubikSemiBold,    
fontWeight:'700',
color:'#1B3D6B',
// textAlign: 'center',
},
titleText: {
  fontSize: 14,
  fontWeight: '600',
  color: '#212529',

},
normaltext:{
  fontSize:12,
  fontWeight:'500',
  color:'#212529',
},
scrollViewContainer: {
  paddingBottom:220
},
linkText: {
  color: '#349FD8',
  textDecorationLine: 'underline',
},

})