import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import AppFonts from '../../Constant/AppFonts';
import AppImage from '../../Constant/AppImage';
import FaqScreen from './List';
import AppColors from '../../Constant/AppColors';
import BottomTab from '../../Components/BottomTab';

const {width} = Dimensions.get('window');

const ScrollableTabs = ({navigation}) => {
  const scrollViewRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const tabData = [
    'Genreal',
    'Payment Related',
    'Vehicle Related',
    'Insurance Relaed',
  
  ];

  const scrollToTab = index => {
    setActiveTab(index);
    scrollViewRef.current?.scrollTo({
      x: (index - 1) * (width / 2),
      animated: true,
    });
  };

  const scrollLeft = () => {
    if (activeTab > 0) {
      scrollToTab(activeTab - 1);
    }
  };

  const scrollRight = () => {
    if (activeTab < tabData.length - 1) {
      scrollToTab(activeTab + 1);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <FaqScreen/>
        );
      case 1:
        return (
          <FaqScreen/>
        );
      case 2:
        return (
          <FaqScreen/>
        );
      case 3:
        return (
          <FaqScreen/>
        );
      case 4:
        return (
          <FaqScreen/>
        );
      default:
        return (
          <FaqScreen/>
        );
    }
  };

  return (
    <View style={styles.container}>
        <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() =>
        // navigation.goBack()
        navigation?.replace("MyDrawer")
        }>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.arrowContainer} onPress={scrollRight}>
          <Image source={AppImage.Rightarrow} style={styles.arrowImage} />
        </TouchableOpacity>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollViewContainer}>
          {tabData.map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.tab, activeTab === index && styles.activeTab]}
              onPress={() => scrollToTab(index)}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === index && styles.activeTabText,
                ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.arrowContainerr} onPress={scrollLeft}>
          <Image source={AppImage.LeftArrow} style={styles.arrowImage} />
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>{renderContent()}</View>
      <BottomTab />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#f8f9fa',
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowContainer: {
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position:"absolute",
    
     right:5,zIndex:1000
  },
  arrowContainerr: {
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position:"absolute",
   left:5,
   zIndex:1000
    
  },
  arrow: {
    fontSize: 18,
    color: '#333',
  },
  scrollViewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 5,
    backgroundColor: '#1F366C',
    borderWidth: 1,
    borderColor: '#ccc',
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: 'white',
    borderColor: '#E7E7E9',
    height: 61,
  },
  tabText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontFamily: AppFonts.RubikSemiBold,
     
  },
  activeTabText: {
    color: '#1F366C',
 textTransform: 'uppercase'
  },
  contentContainer: {
    // marginTop: 20,
    // padding: 20,
    // backgroundColor: '#fff',
    // borderRadius: 10,
     margin:20
  },
  contentText: {
    fontSize: 16,
    color: '#333',
  },
  arrowImage: {
    width: 30,
    height: 30,
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom:20,
    justifyContent: 'space-between', // Evenly distribute space between elements
    height: 56, // Height of the header
  },
  icon: {
    width: 17,
    height: 15,
    resizeMode: 'contain',
  },
  iconm: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  headerText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikMedium,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.blue
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
});

export default ScrollableTabs;
