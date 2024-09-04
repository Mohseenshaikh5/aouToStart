import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import AppImage from '../Constant/AppImage';
import AppColors from '../Constant/AppColors';
import { useNavigation } from '@react-navigation/native';

const BottomTab = () => {
  const navigation = useNavigation();
  const Screen = [
    {
      title: 'Location',
      image: AppImage.ourlocation,
      selected: false,
      nav: 'Location'
    },
    {
      title: 'Our Fleet',
      image: AppImage.Fleet,
      selected: false,
      nav: 'OurFleet'
    },
    {
      title: 'Home',
      image: AppImage.homeinactive,
      selected: false,
      nav: 'MyDrawer'  // This will trigger the replace navigation
    },
    {
      title: 'Offers',
      image: AppImage.Offers,
      selected: false,
      nav: 'Offers'
    },
    {
      title: 'My Account',
      image: AppImage.Accountwhite,
      selected: true,
      nav: 'Account'
    }
  ];

  return (
    <View style={{ width: '100%', height: 80, backgroundColor: 'white', flexDirection: 'row', paddingTop: 10, position: 'absolute', bottom: 0 }}>
      <FlatList
        data={Screen}
        numColumns={5}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              onPress={() => {
                if (item?.nav) {
                  if (item.nav === 'MyDrawer') {
                    navigation.replace('MyDrawer');  // Use replace for MyDrawer
                  } else {
                    navigation.navigate(item.nav);  // Use navigate for other screens
                  }
                }
              }}
              style={{ width: '20%', height: 60, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ width: item?.selected ? '85%' : '100%', height: 60, backgroundColor: item?.selected ? AppColors?.shineblue : 'white', alignItems: 'center', justifyContent: 'center', borderRadius: 10 }}>
                <Image
                  source={item?.image}
                  style={styles.icon}
                />
                <View style={styles.bottomtext}>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: item?.selected ? AppColors?.white : AppColors.Tab }}>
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
}

export default BottomTab;

const styles = StyleSheet.create({
  bottomtext: {
    // Add any additional styling for the bottom text here
  },
  icon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  }
});
