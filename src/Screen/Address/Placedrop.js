import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';
import { useNavigation } from '@react-navigation/native';
import AppImage from '../../Constant/AppImage';

const { width, height } = Dimensions.get('window'); // Get screen width and height

const categories = [
 
  'Abu Dhabi',  // Added locations
  'Dubai',      // Added locations
  'Sharjah',    // Added locations
  'Ajman',      // Added locations
];

const Placedrop = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Location');
  const [pressedItem, setPressedItem] = useState(null);
  const navigation = useNavigation();

  const handleSelect = category => {
    setSelectedCategory(category);
    setDropdownVisible(false);
  };

  const renderDropdown = () => {
    if (!isDropdownVisible) return null;

    return (
      <View style={styles.dropdownContainer}>
        <FlatList
          data={categories}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPressIn={() => setPressedItem(item)}
              onPressOut={() => setPressedItem(null)}
              onPress={() => handleSelect(item)}
              activeOpacity={1} // Prevents dimming
              style={[
                styles.optionButton,
                pressedItem === item && styles.pressedOptionButton,
                index === categories.length - 1 && {
                  borderBottomEndRadius: 15,
                  borderBottomStartRadius: 15,
                },
              ]}>
              <Text
                style={[
                  styles.optionText,
                  pressedItem === item && { color: 'white' },
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={item => item}
          showsVerticalScrollIndicator={true} // Show scroll indicator
          style={styles.list}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.dropdownHeader,
          isDropdownVisible && styles.dropdownHeaderActive,
        ]}>
        <TouchableOpacity
          onPress={() => setDropdownVisible(!isDropdownVisible)}
          style={styles.dropdownButton}>
          <Text style={styles.selectedText}>{selectedCategory}</Text>
          <Image source={AppImage.Dropdown}  style={{width:9,height:6,resizeMode:"contain"}}/>
        </TouchableOpacity>
      </View>

      {renderDropdown()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  dropdownHeader: {
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 20,
    height: 30,
    justifyContent: 'center',
  },
  dropdownHeaderActive: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 0,
    justifyContent:"space-between"
  },
  selectedText: {
    fontSize: 12,
    color: AppColors.gray,
    fontFamily: AppFonts.RubikMedium,
  },
  dropdownContainer: {
    backgroundColor: '#E8E8E8',
    borderColor: '#1B3D6B',
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    width: '100%',
    position: 'absolute',
    top: 30,
    zIndex: 1000,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  list: {
    maxHeight: 100, // Limit the height to 100px, adjust as needed
  },
  optionButton: {
    padding: 10,
    borderBottomColor: '#1B3D6B',
    borderBottomWidth: 1,
  },
  pressedOptionButton: {
    backgroundColor: AppColors.Blue, // Set background color to blue when pressed
  },
  optionText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  pressedOptionText: {
    color: 'white', // Set text color to white when pressed
  },
});

export default Placedrop;
