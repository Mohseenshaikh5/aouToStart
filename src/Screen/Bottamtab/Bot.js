import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Image, View, Text, StyleSheet} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';
import Home from '../../Screen/Dashboard/HOME/Home';
import Account from '../Dashboard/Account/Account';
import CarListing from '../CarListing/CarListing';
import Location from '../Dashboard/Location/Location';
import Offers from '../Dashboard/Offers/Offers';
// Dummy Screen Components
function HomeScreen() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Home Screen</Text>
    </View>
  );
}

function LocationScreen() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Location Screen</Text>
    </View>
  );
}

function FleetScreen() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Fleet Screen</Text>
    </View>
  );
}

function OffersScreen() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Offers Screen</Text>
    </View>
  );
}

function MyAccountScreen() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>My Account Screen</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function Bot({initialTab}) {
  return (
    <Tab.Navigator
    initialRouteName={initialTab || "Home"} // Use the initialTab prop
      screenOptions={({route}) => ({
        tabBarIcon: ({focused}) => {
          let icon;
          let unfocusedIcon;
          let name;
          // Define icons for each route and state
          switch (route.name) {
            case 'Location':
              icon = AppImage.locationwhite;
              unfocusedIcon = AppImage.ourlocation;
              name = 'Locations';
              break;
            case 'Fleet':
              icon = AppImage.whitefleet;
              unfocusedIcon = AppImage.Fleet;
              name = 'Our Fleet';
              break;
            case 'Home':
              icon = AppImage.Home;
              unfocusedIcon = AppImage.homeinactive;
              name = 'Home';
              break;
            case 'Offers':
              icon = AppImage.offerswhite;
              unfocusedIcon = AppImage.Offers;
              name = 'Offers';
              break;
            case 'MyAccount':
              icon = AppImage.Accountwhite;
              unfocusedIcon = AppImage.AccountActive;
              name = 'My Account';
              break;
            default:
              icon = AppImage.defaultIcon;
              unfocusedIcon = AppImage.defaultIconUnfocused;
              break;
          }

          // Return the appropriate icon based on focus state
          return (
            <View
              style={[
                focused ? styles.focusedContainer : null,
                {alignItems: 'center'},
              ]}>
              <Image
                source={focused ? icon : unfocusedIcon}
                style={styles.icon}
              />
              <Text
                style={{
                  color: focused ? 'white' : '#212529',
                  fontSize: 10,
                  fontFamily: AppFonts.RubikMedium,
                  marginTop: 5,
                }}>
                {name}{' '}
              </Text>
            </View>
          );
        },
        tabBarActiveTintColor: AppColors.Blue,
        tabBarInactiveTintColor: AppColors.Tab,
        tabBarStyle: {
          height: 80,
         backgroundColor:AppColors.white,
         
          alignItems: 'center',
          justifyContent: 'center',
        },
        tabBarShowLabel: false,
      })}>
      <Tab.Screen
        name="Location"
        component={Location}
        options={{headerShown: false}}
      />
      <Tab.Screen
        name="Fleet"
        component={CarListing}
        options={{headerShown: false}}
      />
      <Tab.Screen name="Home" component={Home} options={{headerShown: false}} />
      <Tab.Screen
        name="Offers"
        component={Offers}
        options={{headerShown: false}}
      />
      <Tab.Screen
        name="MyAccount"
        component={Account}
        options={{headerShown: false}}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  focusedContainer: {
    backgroundColor: '#1F366C',
    width: 72.75,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,

    opacity: 1,
    padding: 4, // This can be adjusted as needed
  },
});
