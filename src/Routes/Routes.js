import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { NavigationContainer } from '@react-navigation/native';

import RentACar from '../Screen/RentACar/RentACar'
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
import EmiratesID from '../Screen/MyAccount/Document/EmiratesID/EmiratesID';
import Screen1 from '../Screen/MyAccount/Document/OtherNational/Screen1';
import Screen2 from '../Screen/MyAccount/Document/OtherNational/Screen2';
import Screen3 from '../Screen/MyAccount/Document/OtherNational/Screen3';
import EmiratesIDRetake from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDRetake';
import EmiratesIDImport from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDImport';
import EmiratesIDScanner from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDScanner';
const Routes = () => {
  const Stack=createNativeStackNavigator()
  return (
    <NavigationContainer>
      {/* <Stack.Navigator headerMode={'none'} initialRouteName='EmiratesID'> */}
      {/* <Stack.Navigator headerMode={'none'} initialRouteName='UAEDrivingLicense'> */}
      <Stack.Navigator headerMode={'none'} initialRouteName='Splash'>
        <Stack.Screen 
        name='Splash' 
        component={Splash} 
        options={{headerShown:false}}

        />
        <Stack.Screen 
        name='WellCome' 
        component={WellCome}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='RentACar' 
        component={RentACar}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Ready' 
        component={Ready}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Start' 
        component={Start}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='Daily' 
        component={Daily}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='MonthlyDaily' 
        component={MonthlyDaily}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='Login' 
        component={Login}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Register' 
        component={Register}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='MyDrawer' 
        component={MyDrawer}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='PersonalDetails' 
        component={PersonalDetails}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='BillingAddress' 
        component={BillingAddress}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='EditBilling' 
        component={EditBilling}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='Home' 
        component={Home}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Password' 
        component={Password}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='ResetPassword' 
        component={ResetPassword}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='AdditionalDriverDetails' 
        component={AdditionalDriverDetails}
        options={{headerShown:false}}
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
        name='AddDriver' 
        component={AddDriver}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='ResidentUAE' 
        component={ResidentUAE}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='UAEDrivingLicense' 
        component={UAEDrivingLicense}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Scanner' 
        component={Scanner}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='ScannerRetake' 
        component={ScannerRetake}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='ImportScreen' 
        component={ImportScreen}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='EmiratesID' 
        component={EmiratesID}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='EmiratesIDScanner' 
        component={EmiratesIDScanner}
        options={{headerShown:false}}
        />
        <Stack.Screen 
        name='EmiratesIDRetake' 
        component={EmiratesIDRetake}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='EmiratesIDImport' 
        component={EmiratesIDImport}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Screen1' 
        component={Screen1}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Screen2' 
        component={Screen2}
        options={{headerShown:false}}
        />
         <Stack.Screen 
        name='Screen3' 
        component={Screen3}
        options={{headerShown:false}}
        />
        
      </Stack.Navigator>

      </NavigationContainer>
      
    
  )
}

export default Routes

const styles = StyleSheet.create({})