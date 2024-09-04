import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import AppColors from '../../../Constant/AppColors';
import AppFonts from '../../../Constant/AppFonts';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window'); // Get screen width and height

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
              activeOpacity={1}  // Prevents dimming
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
          showsVerticalScrollIndicator={false} // Hides the scroll indicator
          style={styles.list} // Apply border radius to the list container
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.dropdownHeader,
          isDropdownVisible && styles.dropdownHeaderActive, // Adjust border radius based on visibility
        ]}>
        <TouchableOpacity
          onPress={() => setDropdownVisible(!isDropdownVisible)}
          style={styles.dropdownButton}>
          <Text style={styles.selectedText}>{selectedCategory}</Text>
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
    height: 40,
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
  },
  selectedText: {
    fontSize: 12,
    color: AppColors.Tab,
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
    top: 40,
    zIndex: 1000,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  list: {
    maxHeight: 411,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden', // Ensures the borders are respected during scroll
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

export default Dropp;
