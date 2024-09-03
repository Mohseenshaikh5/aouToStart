import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import AppImage from '../../../Constant/AppImage';
import AppColors from '../../../Constant/AppColors';
import AppFonts from '../../../Constant/AppFonts';
import {useNavigation} from '@react-navigation/native';

const categories = [
  'Free Delivery to your location, Abu Dhabi',
  'Delivery to ALRAHA MALL, Abu Dhabi',
  'Dubai International Airport - Terminal 1 Arrival, Dubai',
  'Dubai International Airport - Terminal 2 Arrival, Dubai',
  'Dubai International Airport - Terminal 3 Arrival, Dubai',
  'Al Hamrah Village, Ras Al Khaimah, Ras Al Khaimah',
  // Add more items if necessary
];

const Dropp = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(
    'Choose Drop-off Location',
  );
  const [pressedItem, setPressedItem] = useState(null); // New state for pressed item
  const navigation = useNavigation();

  const handleSelect = category => {
    setSelectedCategory(category);
    setDropdownVisible(false);
  };

  const renderDropdown = () => {
    if (!isDropdownVisible) return null;

    return (
      <View style={styles.dropdown}>
    <FlatList
  data={categories}
  renderItem={({ item, index }) => (
    <TouchableOpacity
      onPressIn={() => setPressedItem(item)} // Set pressed item
      onPressOut={() => setPressedItem(null)} // Reset pressed item when released
      onPress={() => handleSelect(item)}
      style={[
        styles.optionButton,
        pressedItem === item && styles.pressedOptionButton, // Apply pressed style
        index === categories.length - 1 && {
          borderBottomEndRadius: 15,
          borderBottomStartRadius: 15,
        }, // Apply border radius to the last item
      ]}
    >
      <Text style={styles.optionText}>{item}</Text>
    </TouchableOpacity>
  )}
  keyExtractor={(item) => item}
  showsVerticalScrollIndicator={false} // Hides the scroll indicator
  style={{ maxHeight: 411 }} // Set maximum height for the dropdown
/>

      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          marginBottom: 5,
          borderColor: AppColors.blue,
          borderWidth: 1,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderRadius:12,
          borderBottomLeftRadius: isDropdownVisible ? 0 : 20,
          borderBottomRightRadius: isDropdownVisible ? 0 : 20,
          paddingHorizontal: 20,
        }}>
      
        {/* <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <Image
            source={AppImage.locationn}
            style={{width: 11, height: 14}}
            resizeMode="contain"
          />
          <Text style={styles.label}>Drop-off Location</Text>
        </View> */}

        <TouchableOpacity
          onPress={() => setDropdownVisible(!isDropdownVisible)}
          style={[
            styles.dropdownButton,
            // !isDropdownVisible && {borderRadius: 20}, 
          ]}>
             {/* <Image
            source={AppImage.locationn}
            style={{width: 11, height: 14,marginRight:2}}
            resizeMode="contain"
          /> */}
          <Text style={styles.selectedText}>{selectedCategory}</Text>
        </TouchableOpacity>
      </View>

      {renderDropdown()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  dropdownButton: {
     padding: 10,
    // borderTopLeftRadius: 20,
    // borderTopRightRadius: 20,
    borderRadius:30,
    flexDirection:"row",
    alignItems:"center",

    paddingLeft:0
  },
  selectedText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  dropdownImage: {
    width: 24,
    height: 21,
    marginLeft: 10,
    resizeMode: 'contain',
  },
  dropdown: {
    backgroundColor: '#E8E8E8',
    borderColor: '#1B3D6B',
    borderWidth: 1,
    borderRadius: 5,
    width: '100%',
    position: 'absolute',
    top: 40,
    zIndex: 1000,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    height: 151,
  },
  optionButton: {
    padding: 10,
    borderBottomColor: '#1B3D6B',
    borderBottomWidth: 1,

  },
  pressedOptionButton: {
    backgroundColor: AppColors.blue
  },
  optionText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  icon: {
    width: 17,
    height: 15,
    resizeMode: 'contain',
  },
  inputContainer: {
    marginBottom: 5,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  inputContainerCoupen: {
    marginBottom: 5,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal: 20,
    height: 34,
  },
  label: {
    fontSize: 10,
    color: AppColors.Blue,
    fontFamily: AppFonts.RubikRegular,
    paddingLeft: 3,
  },
});

export default Dropp;
