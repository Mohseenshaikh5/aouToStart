import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {NavigationContainer} from '@react-navigation/native';

import RentACar from '../Screen/RentACar/RentACar';
import Splash from '../Screen/Splash/Splash';
import WellCome from '../Screen/WellCome/WellCome';
import Ready from '../Screen/Ready/Ready';
import Start from '../Screen/Start/Start';
import Daily from '../Screen/Auth/DailyMonthly/DailyMonthly';
import Login from '../Screen/Auth/Login/Login';
import MonthlyDaily from '../Screen/Auth/Monthly/MonthlyDaily';
import Register from '../Screen/Auth/Register/Register';
import MyDrawer from '../Screen/Drawer/MyDrawer';
import PersonalDetails from '../Screen/Dashboard/PersonalDetails/PersonalDetails';
import EditBilling from '../Screen/MyAccount/Billing/EditBilling';
import Home from '../Screen/Dashboard/HOME/Home';
import BillingAddress from '../Screen/MyAccount/Billing/BillingAddress';
import Password from '../Screen/MyAccount/Password/Password';
import ResetPassword from '../Screen/MyAccount/Password/ResetPassword';
// import GCCNational from '../Screen/MyAccount/AdditionalDeriver/GCCNational';
import AddDriver from '../Screen/MyAccount/AdditionalDeriver/AddDriver';
import AdditionalDriverDetails from '../Screen/MyAccount/AdditionalDeriver/AdditionalDriverDetails';
import ResidentUAE from '../Screen/MyAccount/Document/ResidentUAE/ResidentUAE';
import Scanner from '../Screen/MyAccount/Document/ResidentUAE/Scanner';
import UAEDrivingLicense from '../Screen/MyAccount/AdditionalDeriver/UAEDrivingLicense';
import ScannerRetake from '../Screen/MyAccount/Document/ResidentUAE/ScannerRetake';
import ImportScreen from '../Screen/MyAccount/Document/ResidentUAE/ImportScreen';
import Passport from '../Screen/Passport/Passport';
import Passportimport from '../Screen/Passport/Passportimport';
import EntryStamp from '../Screen/EntryStamp/EntryStamp';
import EntryStampimport from '../Screen/EntryStamp/EntryStampimport';
import GCCDrivingLicense from '../Screen/GCCDrivingLicense/GCCDrivingLicense';
import GCCDrivingLicenseimport from '../Screen/GCCDrivingLicense/GCCDrivingLicenseimport';
import Gccid from '../Screen/GCCID/Gccid';
import Gccidimport from '../Screen/GCCID/Gccidimport';
import InternationalDrivingPermit from '../Screen/InternationalDrivingPermit/InternationalDrivingPermit';
import InternationalDrivingPermitimport from '../Screen/InternationalDrivingPermit/InternationalDrivingPermitimport';
import BottomTab from '../Components/BottomTab';
import Bot from '../Screen/Bottamtab/Bot';
import ScanDocument from '../Components/ScanDocument';
import CarListing from '../Screen/CarListing/CarListing';
import CarDetails from '../Screen/CarListing/CarDetails';
import QuotationRequest from '../Screen/CarListing/QuotationRequest';
const Routes = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      {/* <Stack.Navigator headerMode={'none'} initialRouteName='PersonalDetails'> */}
      {/* <Stack.Navigator headerMode={'none'} initialRouteName='UAEDrivingLicense'> */}
      <Stack.Navigator headerMode={'none'} initialRouteName="Splash">
        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="WellCome"
          component={WellCome}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="RentACar"
          component={RentACar}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Ready"
          component={Ready}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Start"
          component={Start}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Daily"
          component={Daily}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="MonthlyDaily"
          component={MonthlyDaily}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="MyDrawer"
          component={MyDrawer}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="PersonalDetails"
          component={PersonalDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BillingAddress"
          component={BillingAddress}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EditBilling"
          component={EditBilling}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Password"
          component={Password}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ResetPassword"
          component={ResetPassword}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="AdditionalDriverDetails"
          component={AdditionalDriverDetails}
          options={{headerShown: false}}
        />

        {/* <Stack.Screen 
        name='GCCNational' 
        component={GCCNational}
        options={{headerShown:false}}
        /> */}
        {/* <Stack.Screen 
        name='OtherNational' 
        component={OtherNational}
        options={{headerShown:false}}
        /> */}
        <Stack.Screen
          name="AddDriver"
          component={AddDriver}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ResidentUAE"
          component={ResidentUAE}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="UAEDrivingLicense"
          component={UAEDrivingLicense}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Scanner"
          component={Scanner}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ScannerRetake"
          component={ScannerRetake}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ImportScreen"
          component={ImportScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Passport"
          component={Passport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Passportimport"
          component={Passportimport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EntryStamp"
          component={EntryStamp}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EntryStampimport"
          component={EntryStampimport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="GCCDrivingLicense"
          component={GCCDrivingLicense}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="GCCDrivingLicenseimport"
          component={GCCDrivingLicenseimport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Gccid"
          component={Gccid}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Gccidimport"
          component={Gccidimport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="InternationalDrivingPermit"
          component={InternationalDrivingPermit}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="InternationalDrivingPermitimport"
          component={InternationalDrivingPermitimport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ScanDocument"
          component={ScanDocument}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CarListing"
          component={CarListing}
          options={{headerShown: false}}
        />
           <Stack.Screen
          name="CarDetails"
          component={CarDetails}
          options={{headerShown: false}}
        />
           <Stack.Screen
          name="QuotationRequest"
          component={QuotationRequest}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;

const styles = StyleSheet.create({});
