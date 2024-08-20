import 'react-native-gesture-handler';
import { SafeAreaView, StyleSheet, Text} from 'react-native'
import React from 'react'
import Routes from './src/Routes/Routes'
import MonthlyDaily from './src/Screen/Auth/Monthly/MonthlyDaily'
import DailyMonthly from './src/Screen/Auth/DailyMonthly/DailyMonthly'
import Login from './src/Screen/Auth/Login/Login'
import BottomTab from './src/Components/BottomTab'
import CustomHeader from './src/Components/CustomHeader'
import Offers from './src/Screen/Dashboard/Offers/Offers';
import Booking from './src/Screen/Dashboard/Booking/Booking';
import PersonalDetails from './src/Screen/Dashboard/PersonalDetails/PersonalDetails';
import Country from './src/Screen/Country/Country';
import Billing from './src/Screen/MyAccount/Billing/BillingAddress';
import MyDrawer from './src/Screen/Drawer/MyDrawer';



const App = () => {
  return (
    <SafeAreaView style={{flex:1}}>
      {/* <CustomHeader/> */}
      {/* <SliderInfo/> */}
      <Routes/> 
      {/* <GMap/> */}
      {/* <Billing/> */}
      {/* <Login/> */}
      {/* <DailyMonthly/> */}
      {/* <MyDrawer/> */}
{/* <MonthlyDaily/> */}
{/* <DailyMonthly/> */}
{/* <Offers/> */}
{/* <BottomTab/> */}
{/* <Register/> */}
{/* <MyAccount/> */}
{/* <AdditionalDriver/> */}
{/* <Booking/> */}
{/* <PersonalDetails/> */}
{/* <Country/> */}
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({})