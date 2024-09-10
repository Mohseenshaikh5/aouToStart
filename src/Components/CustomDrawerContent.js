import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import AppColors from '../Constant/AppColors';
import AppImage from '../Constant/AppImage';

import {FlatList} from 'react-native-gesture-handler';
import AppFonts from '../Constant/AppFonts';

const CustomDrawerContent = props => {
  const CustomScreen = [
    {
      title: 'Home',
      image: AppImage.House,
      nav: 'Home',
    },
    {
      title: 'General',
      image: AppImage.General,
      nav: 'General',
    },
    {
      title: 'Book A Car',
      image: AppImage.car,
      nav: 'BookCar',
    },
    {
      title: 'Blogs',
      image: AppImage.Blog,
      nav: 'Blogs',
    },
    {
      title: 'My Account',
      image: AppImage.account,
      nav: 'MyAccount',
      // nav: 'Account'
    },
    {
      title: 'My Booking',
      image: AppImage.booking,
      nav: 'MY BOOKING',
    },
    {
      title: 'Our Location',
      image: AppImage.location,
      nav: 'Location',
    },
    {
      title: 'FAQ',
      image: AppImage.faq,
      nav: 'FaqScreen',
    },

    // {
    //   title: 'Support',
    //   image: AppImage.support,
    //   nav: 'Support',
    // },
    // {
    //   title: 'Share',
    //   image: AppImage.share,
    //   nav: 'SHARE',
    // },
    // {
    //   title: 'Notification',
    //   image: AppImage.notification,
    //   nav: 'Notification',
    // },
    {
      title: 'Offers',
      image: AppImage.discount,
      nav: 'Offers',
    },
    // {
    //   title: 'Refers & Earn',
    //   image: AppImage.earn,
    //   nav: 'earn',
    // },
    // {
    //   title: 'Rate Us',
    //   image: AppImage.rate,
    //   nav: 'RateUs',
    // },
    {
      title: 'Company And Legal',
      image: AppImage.Companyandlegal,
      nav: 'Companyandlegal',
    },
   
  ];

  return (
    <ScrollView style={{backgroundColor: AppColors.shineblue}}>
      <View style={styles.container}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <View style={styles.header}>
            <Image source={AppImage.Logo} style={styles.image} />
            <View style={styles.textcontainer}>
              <Text style={styles.text}>autostrad</Text>
            </View>
          </View>
        </View>
      </View>
      <FlatList
        data={CustomScreen}
        renderItem={({item}) => {
          return (
            <View style={{backgroundColor: AppColors.Blue}}>
              {/* dont give hight to drawer */}

              <View style={{width: '100%'}}>
                <View style={{flexDirection: 'row'}}>
                  <Image source={item?.image} style={styles.Image} />

                  <View style={styles.design}>
                    <Text
                      style={styles.textdesign}
                      onPress={() => {
                        props.navigation.navigate(item?.nav);
                      }}>
                      {item?.title}
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    height: 0.48,
                    width: '93%',
                    backgroundColor: AppColors.line,
                    marginLeft: 10,
                  }}></View>
              </View>
            </View>
          );
        }}
      />
      {/* <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.car}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('BookCar')}}>BOOK A CAR</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.account}
       style={styles.account}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Account')}}>MY ACCOUNT</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.booking}
       style={styles.booking}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Booking')}}>MY BOOKING</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row',alignItems:'center',marginLeft:10}}>
       <Image
       source={AppImage.location}
       style={styles.locationIcon}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Location')}}>OUR LOCATION</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.FAQ}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('FAQ')}}>FAQ' SELF DRIVE</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.support}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Support')}}>SUPPORT</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.share}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('SHARE')}}>SHARE</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.notification}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Notification')}}>NOTIFICATION</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.discount}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Offers')}}>OFFERS</Text>
       </View>
        </View>
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.earn}
       style={styles.earn}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('Earn')}}> EARN</Text>
       </View>
       
        </View>
        
        <View style={{height:0.5,width:'92%',backgroundColor:AppColors.line,marginLeft:10}}>
        </View>
        <View style={{flexDirection:'row'}}>
       <Image
       source={AppImage.rate}
       style={styles.Image}
            />
      <View style={styles.design}>
      <Text style={styles.textdesign} onPress={()=>{props.navigation.navigate('RateUs')}}>RATE US</Text>
       </View>
       </View> */}

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => {
          props.navigation.navigate('Login');
        }}>
        <View style={styles.logoutButtonContent}>
          <Image source={AppImage.logout} style={styles.logout} />
          <Text style={styles.loginButtonText}>Logout</Text>
        </View>
      </TouchableOpacity>
      {/* </View>
         </View> */}
    </ScrollView>
  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: '100%',
    height: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 25,
  },
  image: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 24,
    color: AppColors.white,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  textcontainer: {
    marginLeft: 10,
  },
  Image: {
    height: 28,
    width: 28,
    margin: 10,
    marginLeft: 10,
    resizeMode:"contain"
  },
  textdesign: {
  fontFamily:AppFonts.RubikMedium,
    fontSize: 14,
    color: AppColors.white,
    marginLeft: 5,
    marginTop: 15,
  },
  logoutButton: {
    padding: 17,
  },
  logoutButtonContent: {
    alignItems: 'center',
    height: 37,
    borderRadius: 20,
    backgroundColor: AppColors.white,
    width: 228,
    flexDirection: 'row',
    // justifyContent:'center',
    // alignItems:'center'
  },
  loginButtonText: {
    color: AppColors.blue,
    fontSize: 12,
   fontFamily:AppFonts.RubikSemiBold,
    marginLeft: 15,
  },
  logout: {
    width: 23,
    height: 25,
    marginLeft: 25,
  },
  locationIcon: {
    width: 20,
    height: 24,
    resizeMode: 'contain',
    margin: 10,
    marginLeft: 5,
  },
  earn: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    margin: 10,
    marginLeft: 15,
  },
  FAQ: {
    width: 24,
    height: 21,
  },
  booking: {
    width: 18,
    height: 20,
    resizeMode: 'contain',
    margin: 10,
    marginLeft: 15,
  },
  account: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
    margin: 10,
    marginLeft: 15,
  },
});
