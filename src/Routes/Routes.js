import {StyleSheet} from 'react-native';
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
import EmiratesID from '../Screen/MyAccount/Document/EmiratesID/EmiratesID';
import EmiratesIDRetake from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDRetake';
import EmiratesIDImport from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDImport';
import EmiratesIDScanner from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDScanner';
import HomeCountryDrivingLicense from '../Screen/MyAccount/Document/HomeCountryDrivingLicense/HomeCountryDrivingLicense';
import HomeScanner from '../Screen/MyAccount/Document/HomeCountryDrivingLicense/HomeScanner';
import HomeRetake from '../Screen/MyAccount/Document/HomeCountryDrivingLicense/HomeRetake';
import HomeImport from '../Screen/MyAccount/Document/HomeCountryDrivingLicense/HomeImport';
import TranslationOfDL from '../Screen/MyAccount/Document/OtherNational/TranslationOfDL';
import TranslationScanner from '../Screen/MyAccount/Document/OtherNational/TranslationScanner';
import TranslationRetake from '../Screen/MyAccount/Document/OtherNational/TranslationRetake';
import TranslationImport from '../Screen/MyAccount/Document/OtherNational/TranslationImport';
import GMap from '../Screen/GMap/GMap';
import Location from '../Screen/Dashboard/Location/Location';
import LocationDetailsScreen from '../Screen/Dashboard/Location/LocationDetailsScreen';
import TouristVisa from '../Screen/MyAccount/Document/OtherNational/TouristVisa';
import TouristVisaScanner from '../Screen/MyAccount/Document/OtherNational/TouristVisaScanner';
import TouristVisaRetake from '../Screen/MyAccount/Document/OtherNational/TouristVisaRetake';
import TouristVisaImport from '../Screen/MyAccount/Document/OtherNational/TouristVisaImport';
import EditPersonalDetails from '../Screen/Dashboard/PersonalDetails/EditPersonalDetails';
import Homeimportnew from '../Screen/MyAccount/Document/HomeCountryDrivingLicense/Homeimportnew';
import importScreennew from '../Screen/MyAccount/AdditionalDeriver/importScreennew';
import TranslationOfDLimport from '../Screen/MyAccount/Document/OtherNational/TranslationOfDLimport';
import TouristVisaimportnew from '../Screen/MyAccount/Document/OtherNational/TouristVisaimportnew';
import EmiratesIDImportnew from '../Screen/MyAccount/Document/EmiratesID/EmiratesIDImportnew';
import SpecialOffers from '../Screen/Dashboard/Offers/SpacialOffer';
import Companyandlegal from '../Screen/CompanyandLegal/Companyandlegal';
import Contactus from '../Screen/CompanyandLegal/Contactus';
import Career from '../Screen/CompanyandLegal/Career';
import FAQ from '../Screen/Dashboard/FAQ/Courousel';
import FaqScreen from '../Screen/FAQ/FaqScreen';
import General from '../Screen/General/General';
import LostAndFound from '../Screen/General/LostAndFound';
import CustomerFeedback from '../Screen/General/CustomerFeedback';
import Blogs from '../Screen/Blogs/Blogs';
import AboutUAE from '../Screen/Blogs/AboutUAE';
import AllBlogs from '../Screen/Blogs/AllBlogs';
import OtherBlogs from '../Screen/Blogs/OtherBlogs';
import DetailedBlog from '../Screen/Blogs/DetailedBlog';
import Leasing from '../Screen/Dashboard/Leasing/Leasing';
import CorporateLeasing from '../Screen/Dashboard/Leasing/CorporateLeasing';
import BusesandCommercialVehicles from '../Screen/Dashboard/Leasing/BusesandCommercialVehicles';
import BookingCar from '../Screen/Booking/BookingCar';
import Filter from '../Screen/Booking/Filter';
import Bookings from '../Screen/Dashboard/Booking/Bookings';
import UpcomingReservation from '../Screen/Dashboard/Booking/UpcomingReservation';
import CurrentReservation from '../Screen/Dashboard/Booking/CurrentReservation';
import PastReservation from '../Screen/Dashboard/Booking/PastReservation';
import CancelledReservation from '../Screen/Dashboard/Booking/CancelledReservation';
import BookingAfter from '../Screen/Booking/BookingAfter';
import Address from '../Screen/Address/Address';
import PaymentGateway from '../Screen/Address/PaymentGateway';
import BookingSuccesful from '../Screen/Address/BookingSuccesful';
import Error from '../Screen/Address/Error';
import PrivacyPolicy from '../Screen/CompanyandLegal/PrivacyPolicy';
import TermsandConditions from '../Screen/CompanyandLegal/TermsandConditions';
import Award from '../Screen/CompanyandLegal/Award';
import Group from '../Screen/Booking/Group';
import EmiratesweserveDetails from '../Screen/Dashboard/HOME/EmiratesweserveDetails';
import TopLandmark from '../Screen/Dashboard/HOME/TopLandmark';
import TopLandmarDetails from '../Screen/Dashboard/HOME/TopLandmarDetails';

const Routes = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator headerMode="none" initialRouteName="Splash">
        {/* <Stack.Navigator headerMode="none" initialRouteName=" BusesandCommercialVehicles"> */}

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
        <Stack.Screen
          name="HomeCountryDrivingLicense"
          component={HomeCountryDrivingLicense}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeScanner"
          component={HomeScanner}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeRetake"
          component={HomeRetake}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeImport"
          component={HomeImport}
          options={{headerShown: false}}
        />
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
        {/* <Stack.Screen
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
        /> */}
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
          name="BottomTab"
          component={BottomTab}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Bot"
          component={Bot}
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
        <Stack.Screen
          name="EmiratesID"
          component={EmiratesID}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EmiratesIDRetake"
          component={EmiratesIDRetake}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EmiratesIDImport"
          component={EmiratesIDImport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EmiratesIDScanner"
          component={EmiratesIDScanner}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TranslationOfDL"
          component={TranslationOfDL}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TranslationScanner"
          component={TranslationScanner}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TranslationRetake"
          component={TranslationRetake}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TranslationImport"
          component={TranslationImport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="GMap"
          component={GMap}
          options={{headerShown: false}}
        />
        {/* <Stack.Screen
          name="Location"
          component={Location}
          options={{headerShown: false}}
        /> */}
        <Stack.Screen
          name="LocationDetailsScreen"
          component={LocationDetailsScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TouristVisa"
          component={TouristVisa}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TouristVisaScanner"
          component={TouristVisaScanner}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TouristVisaRetake"
          component={TouristVisaRetake}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TouristVisaImport"
          component={TouristVisaImport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EditPersonalDetails"
          component={EditPersonalDetails}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Homeimportnew"
          component={Homeimportnew}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="importScreennew"
          component={importScreennew}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TranslationOfDLimport"
          component={TranslationOfDLimport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TouristVisaimportnew"
          component={TouristVisaimportnew}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EmiratesIDImportnew"
          component={EmiratesIDImportnew}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Companyandlegal"
          component={Companyandlegal}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SpecialOffer"
          component={SpecialOffers}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Contactus"
          component={Contactus}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Career"
          component={Career}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="FaqScreen"
          component={FaqScreen}
          options={{headerShown: false}}
        />
        {/* <Stack.Screen
        name="FaqScreen"
        component={FaqScreen}
        options={{headerShown: false}}
      /> */}
        <Stack.Screen
          name="General"
          component={General}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="LostAndFound"
          component={LostAndFound}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CustomerFeedback"
          component={CustomerFeedback}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Blogs"
          component={Blogs}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="AboutUAE"
          component={AboutUAE}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="AllBlogs"
          component={AllBlogs}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="OtherBlogs"
          component={OtherBlogs}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="DetailedBlog"
          component={DetailedBlog}
          options={{headerShown: false}}
        />
        {/* <Stack.Screen
        name="FaqScreen"
        component={FaqScreen}
        options={{headerShown: false}}
      /> */}
        <Stack.Screen
          name="Leasing"
          component={Leasing}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CorporateLeasing"
          component={CorporateLeasing}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BusesandCommercialVehicles"
          component={BusesandCommercialVehicles}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BookingCar"
          component={BookingCar}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Group"
          component={Group}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Bookings"
          component={Bookings}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="UpcomingReservation"
          component={UpcomingReservation}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CurrentReservation"
          component={CurrentReservation}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="PastReservation"
          component={PastReservation}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CancelledReservation"
          component={CancelledReservation}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="BookingAfter"
          component={BookingAfter}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Address"
          component={Address}
          options={{headerShown: false}}
        />
          <Stack.Screen
          name="PaymentGateway"
          component={PaymentGateway}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BookingSuccesful"
          component={BookingSuccesful}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="Error"
          component={Error}
          options={{headerShown: false}}
        />

      <Stack.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicy}
        options={{headerShown:false}}
      />
      <Stack.Screen
        name="TermsandConditions"
        component={TermsandConditions}
        options={{headerShown:false}}
      />
      <Stack.Screen
        name="Award"
        component={Award}
        options={{headerShown:false}}
      />
       <Stack.Screen
        name="EmiratesweserveDetails"
        component={EmiratesweserveDetails}
        options={{headerShown:false}}
      />
         <Stack.Screen
        name="TopLandmark"
        component={TopLandmark}
        options={{headerShown:false}}
      />
        <Stack.Screen
        name="TopLandmarDetails"
        component={TopLandmarDetails}
        options={{headerShown:false}}
      />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;

const styles = StyleSheet.create({});
