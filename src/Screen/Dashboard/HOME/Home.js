import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Switch ,Image} from 'react-native';
import AppImage from '../../../Constant/AppImage';
import AppFonts from '../../../Constant/AppFonts';
import AppColors from '../../../Constant/AppColors';
import App from '../../../../App';

const CarBookingScreen = () => {
  const [isAbove21, setIsAbove21] = useState(true);
  const [selectedTab, setSelectedTab] = useState('Daily Rental'); // State for selected tab
  const [isYesSelected, setIsYesSelected] = useState(true); // Default state to "Yes"
  const toggleSwitch = () => setIsAbove21(previousState => !previousState);

  const renderTabContent = () => {
    if (selectedTab === 'Daily Rental') {
      return (
        <View>
          {/* Content specific to Daily Rental tab */}
          <View style={styles.inputContainer}>
            <View style={{flexDirection:"row",alignItems:"center",marginTop:10,}}>
            <Image source={AppImage.location} style={{width:15,height:15,resizeMode:"contain",}}/>
        
            <Text style={styles.label}>Pick-Up Location</Text>
            </View>

            <Text style={styles.input}> Aurangabad </Text>
          </View>
          <Text style={styles.subheader}>Deliver to me?</Text>

          <View style={styles.inputContainer}>
            <View style={{flexDirection:"row",alignItems:"center",marginTop:10,}}>
            <Image source={AppImage.location} style={{width:15,height:15,resizeMode:"contain",}}/>
        
            <Text style={styles.label}>Drop-off Location</Text>
            </View>

            <Text style={styles.input}> Aurangabad </Text>
          </View>
          <Text style={styles.subheader}>Deliver to me?</Text>

          <View style={styles.dateTimeContainer}>
            <View style={styles.dateTimeInputContainer}>
            <View style={{flexDirection:"row",alignItems:"center",marginTop:10,}}>
            <Image source={AppImage.calender} style={{width:15,height:15,resizeMode:"contain",}}/>
        
            <Text style={styles.label}>Pick-up Date / Time</Text>
            </View>
            <Text style={styles.input}>26 Jul 2024,
            10:30 AM </Text>
            </View>
            <View style={styles.dateTimeInputContainer}>
              <View style={{flexDirection:"row",alignItems:"center",marginTop:10,}}>
            <Image source={AppImage.calender} style={{width:15,height:15,resizeMode:"contain",}}/>
        
            <Text style={styles.label}>Return Date </Text>
            </View>
            <Text style={styles.input}>26 Jul 2024,
            10:30 AM </Text>
            </View>
          </View>
          <Text style={[styles.subheader,{marginTop:10}]}>Coupon Code</Text>

          <View style={styles.inputContainer}>
           
            <TextInput style={styles.input} placeholder="Enter Your Coupon code"  placeholderTextColor={AppColors.Blue}/>
          </View>
        </View>
      );
    } else if (selectedTab === 'Monthly Subscription') {
      return (
        <View>
          {/* Content specific to Monthly Subscription tab */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Subscription Location</Text>
            <TextInput style={styles.input} placeholder="Aurangabad" />
          </View>

          <View style={styles.dateTimeContainer}>
            <View style={styles.dateTimeInputContainer}>
              <Text style={styles.label}>Start Date</Text>
              <TextInput style={styles.input} placeholder="01 Aug 2024, 10:30 AM" />
            </View>
            <View style={styles.dateTimeInputContainer}>
              <Text style={styles.label}>End Date</Text>
              <TextInput style={styles.input} placeholder="01 Sep 2024, 10:30 AM" />
            </View>
          </View>
        </View>
      );
    }
  };

  return (
    <View style={styles.container}>
     <View style={styles.headerContainer}>
      <Image source ={AppImage.Burger} style={styles.icon} />
      <Image source ={AppImage.autostradlogo} style={styles.iconn} />
      <Image source ={AppImage.homemessage} style={styles.iconm} />
    </View>
      <Text style={styles.headerText}>Book your dream car now!</Text>

      <View style={styles.tabContainert}>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'Daily Rental' && styles.activeTab]}
          onPress={() => setSelectedTab('Daily Rental')}
        >
          <Text style={[styles.tabText, selectedTab === 'Daily Rental' && styles.activeTabText]}>
            Daily Rental
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'Monthly Subscription' && styles.activeTab]}
          onPress={() => setSelectedTab('Monthly Subscription')}
        >
          <Text style={[styles.tabText, selectedTab === 'Monthly Subscription' && styles.activeTabText]}>
            Monthly Subscription
          </Text>
        </TouchableOpacity>
      </View>

      {renderTabContent()}

      <View style={styles.switchContainer}>
        <Text style={styles.label}>Age is above 21?</Text>
        <View style={styles.switchGroup}>
          
          <Text style={styles.switchLabel}>Yes</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isAbove21 ? '#f5dd4b' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isAbove21}
          />
          <Text style={styles.switchLabel}>No</Text>
        </View>
      </View>
  

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Find My Car</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Evenly distribute space between elements
    height: 56, // Height of the header
    backgroundColor: '#fff', // Background color of the header
  },
  icon: {
    width: 28,
    height: 24,
    resizeMode: 'contain',
  },
  iconm: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
 
  headerText: {
    fontSize: 14,
  fontFamily:AppFonts.RubikBold,
    textAlign: 'center',
    marginVertical: 5,
    color:AppColors.Blue
  },
  tabContainer: {
    flexDirection: 'row',
  
    marginBottom: 16,
    backgroundColor:AppColors.Blue,
    borderRadius:50,
    height:40,
    alignItems:"center"
  },
  tabContainert: {
    flexDirection: 'row',
  
    marginBottom: 16,
    backgroundColor:AppColors.Blue,
    borderRadius:50,
    height:40,
    alignItems:"center"
    
  },
  tabButtont: {
    flex: 1,
  margin:10,
    
    alignItems: 'center',
    borderRadius: 25,
    marginHorizontal: 5,
    justifyContent:"center"

  },
  tabButton: {
    flex: 1,
  margin:10,
    
    alignItems: 'center',
    borderRadius: 25,
    marginHorizontal: 5,
    justifyContent:"center"

  },
  activeTab: {
    backgroundColor: AppColors.white,height:30
  },
  tabText: {
    color: AppColors.white,
    fontSize:12,
    fontFamily:AppFonts.RubikMedium
  },
  activeTabText: {
    color: AppColors.Blue
  },
  inputContainer: {
    marginBottom: 16,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal:20
  },
  label: {
    fontSize: 10,
    color: AppColors.Blue,
    fontFamily:AppFonts.RubikRegular,paddingLeft:3
  },
  input: {
   color:AppColors.Blue,
   
    fontSize:12,
    fontFamily:AppFonts.RubikSemiBold,
    paddingVertical:10
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateTimeInputContainer: {
    flex: 1,
    marginRight: 8,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal:20
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    marginHorizontal: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#0000FF',
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  iconn:{
    width:200,height:50,resizeMode:"contain"
  },
  subheader:{
fontSize:14,
fontFamily:AppFonts.RubikSemiBold,
color:AppColors.Blue,
alignSelf:"center",
marginBottom:10
  }
});

export default CarBookingScreen;
