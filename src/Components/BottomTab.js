import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import AppImage from '../Constant/AppImage';
import AppColors from '../Constant/AppColors';
import {useNavigation} from '@react-navigation/native';

const BottomTab = ({isSelectedTitle}) => {
  const navigation = useNavigation();
  const Screen = [
    {
      title: 'Location',
      image: AppImage.ourlocation,
      selected: false,
      nav: 'Location',
    },
    {
      title: 'Our Fleet',
      image: AppImage.Fleet,
      selected: false,
      nav: 'Fleet',
    },
    {
      title: 'Home',
      image: AppImage.homeinactive,
      selected: false,
      nav: 'Home',
    },
    {
      title: 'Offers',
      image: AppImage.Offers,
      selected: false,
      nav: 'Offers',
    },
    // {
    //   title: 'My Account',
    //   image: isSelectedTitle ? AppImage?.AccountActive : AppImage.Accountwhite,
    //   selected: isSelectedTitle ? false : true,
    //   nav: 'MyAccount',
    // },
    {
      title: 'My Account',
      image:  AppImage?.AccountActive ,
      selected:  false ,
      nav: 'MyAccount',
    },
  ];

  Screen?.map(i => {
    if (isSelectedTitle == i?.title) {
      i.selected = true;
    }
    return i;
  });
  return (
    <View
      style={{
        width: '100%',
        height: 80,
        backgroundColor: 'white',
        flexDirection: 'row',
        paddingTop: 10,
        position: 'absolute',
        bottom: 0,
      }}>
      <FlatList
        data={Screen}
        numColumns={5}
        renderItem={({item}) => {
          return (
            <TouchableOpacity
              onPress={() => {
                if (item?.nav) {
                  navigation.navigate('MyDrawer', {
                    screen: 'Home',
                    params: {
                      screen: item?.nav,
                    },
                  });
                  // navigation.navigate("MyDrawer",{screen:"Home",{screen:"Home"}})
                }
              }}
              style={{
                width: '20%',
                height: 60,
                backgroundColor: 'white',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View
                style={{
                  width: item?.selected ? '85%' : '100%',
                  height: 60,
                  backgroundColor: item?.selected
                    ? AppColors?.shineblue
                    : 'white',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 10,
                }}>
                {/* <View style={{width:'85%',height:60,backgroundColor:item?.selected?AppColors?.Blue:'white',alignItems:'center',justifyContent:'center',borderRadius:10}}> */}
                <Image
                  source={item?.image}
                  style={[
                    styles.icon,
                    {
                      tintColor: item?.selected
                        ? AppColors.white
                        : AppColors.black,
                    },
                  ]}
                />
                <View style={styles.bottomtext}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: item?.selected ? AppColors?.white : AppColors.Tab,
                    }}>
                    {item?.title}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

// data={Screen}
// renderItem={({item})=>{
//   return(
//    <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//    <Image
//  source={AppImage.ourlocation}
//  style={styles.icon}
//  />
//  <View style={styles.bottomtext}>
//   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//   >Location</Text>
//  </View>
//  </View>
//   )}}
//  />
//  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//    <Image
//  source={AppImage.Fleet}
//  style={{height:21,width:24,resizeMode:'contain',color:AppColors.Tab}}
//  />
//  <View style={styles.bottomtext}>
//   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//   >Our Fleet</Text>
//  </View>
//  </View>

//  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//  <View style={{height:60,width:60,backgroundColor:AppColors.Blue,justifyContent:'center',alignItems:'center',borderRadius:12}}>
//   <Image
//  source={AppImage.House}
//  style={{height:24,width:24,resizeMode:'contain',backgroundColor:'yellow'}}
//  />
//  <View style={styles.bottomtext}>
//   <Text style={{fontSize:12,fontWeight:500,color:AppColors.white}}
//   >Home</Text>
//  </View>
//  </View>
//  </View>
//  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//  <Image
//  source={AppImage.Offers}
//  style={{height:24,width:24,resizeMode:'contain'}}
//  />
//  <View style={styles.bottomtext}>
//   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//   >Offers</Text>
//  </View>
//  </View>
//  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//  <Image
//  source={AppImage.acc}
//  style={{height:24,width:17,resizeMode:'contain'}}
//  />
//  <View style={styles.bottomtext}>
//   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//   >My_Account</Text>
//  </View>
//  </View>
// </View>

export default BottomTab;

const styles = StyleSheet.create({
  bottomtext: {
    // <FlatList
  },
  icon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
    // color:AppColors.Tab
  },
});
