import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Button, View, StyleSheet, Share } from 'react-native';
import BookCar from '../Dashboard/BookCar/BookCar';
import Home from '../Dashboard/HOME/Home';
import Account from '../Dashboard/Account/Account';
// import Booking from '../Dashboard/Booking/Booking';
import Earn from '../Dashboard/Earn/Earn';
import FAQ from '../Dashboard/FAQ/Courousel';
import Support from '../Dashboard/Support/Support';
import Notification from '../Dashboard/Notification/Notification';
import Offers from '../Dashboard/Offers/Offers';
import SHARE from '../Dashboard/SHARE/SHARE';
import RateUs from '../Dashboard/RateUs/RateUs';
import Booking from '../Dashboard/Booking/Bookings';
import CustomDrawerContent from '../../Components/CustomDrawerContent';
import Bot from '../Bottamtab/Bot';

const MyDrawer = ({ navigation }) => {
  const Drawer = createDrawerNavigator();
  return (
    <View style={{ flex: 1 }}>
      <Drawer.Navigator drawerContent={props => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="BottomTab" component={Bot} options={{headerShown:false}}/>

      <Drawer.Screen 
          name="Home" 
          options={{
            headerShown: false,
            drawerItemStyle: { display: 'none' } 
          }}
        >
          {() => <Bot initialTab="Home" />} 
        </Drawer.Screen>
        
        <Drawer.Screen name="BookCar" component={BookCar}/>
        <Drawer.Screen name="Account" component={Account} options={{headerShown:false}}/>
        <Drawer.Screen name="Booking" component={Booking}  options={{headerShown:false}}/>
        <Drawer.Screen name="Earn" component={Earn}/>
        <Drawer.Screen name="FAQ" component={FAQ}/>
        <Drawer.Screen name="Support" component={Support}/>
        <Drawer.Screen name="SHARE" component={SHARE}/>
        <Drawer.Screen name="Notification" component={Notification}/>
       

        <Drawer.Screen 
          name="Offers" 
          options={{
            headerShown: false,
            drawerItemStyle: { display: 'none' } 
          }}
        >
          {() => <Bot initialTab="Offers" />} 
        </Drawer.Screen>
        <Drawer.Screen name="RateUs" component={RateUs}/>

      </Drawer.Navigator>
    </View>
  );
};

export default MyDrawer
const styles = StyleSheet.create({
  
  })


