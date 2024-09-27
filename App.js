import 'react-native-gesture-handler';
import { SafeAreaView, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import Routes from './src/Routes/Routes'
import MonthlyDaily from './src/Screen/Auth/Monthly/MonthlyDaily'
import DailyMonthly from './src/Screen/Auth/DailyMonthly/DailyMonthly'
import Login from './src/Screen/Auth/Login/Login'
import BottomTab from './src/Components/BottomTab'
import CustomHeader from './src/Components/CustomHeader'
import Offers from './src/Screen/Dashboard/Offers/Offers';
import Booking from './src/Screen/Dashboard/Booking/Bookings';
import PersonalDetails from './src/Screen/Dashboard/PersonalDetails/PersonalDetails';
import Country from './src/Screen/Country/Country';
import Billing from './src/Screen/MyAccount/Billing/BillingAddress';
import MyDrawer from './src/Screen/Drawer/MyDrawer';
import CustomeDropDown from './src/Screen/MyAccount/Billing/CustomeDropDown';
import FAQ from './src/Screen/Dashboard/FAQ/Courousel';
import BookingAfter from './src/Screen/Booking/BookingAfter';
import Group from './src/Screen/Booking/Group';



const App = () => {
  return (
    <SafeAreaView style={{flex:1}}>
      {/* <CustomHeader/> */}
      {/* <SliderInfo/> */}
      <Routes/> 
      {/* <Group/> */}
      
      {/* <FAQ/> */}
      {/* <View style={{zIndex:1,position:'absolute',backgroundColor:'red',width:'100%',top:55}}>
      <CustomeDropDown/>
      </View>
      <View style={{zIndex:2,position:'absolute',backgroundColor:'yellow',width:'100%'}}>
      <CustomeDropDown/>
      </View> */}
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

// const styles = StyleSheet.create({})
// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const App = () => {
//   return (
//     <View>
//       <Text>App</Text>
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({})