import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import AppColors from '../../../Constant/AppColors';
import AppFonts from '../../../Constant/AppFonts';
import AppImage from '../../../Constant/AppImage';

const DropdownComponent = ({ data, placeholder, onSelect }) => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(placeholder);
  const [pressedItem, setPressedItem] = useState(null);

  const handleSelect = (item) => {
    setSelectedItem(item);
    setDropdownVisible(false);
    onSelect(item); // Pass the selected item back to the parent
  };

  const renderDropdown = () => {
    if (!isDropdownVisible) return null;

    return (
      <View style={styles.dropdownContainer}>
        <FlatList
          data={data}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPressIn={() => setPressedItem(item)}
              onPressOut={() => setPressedItem(null)}
              onPress={() => handleSelect(item)}
              activeOpacity={1} // Prevents dimming
              style={[
                styles.optionButton,
                pressedItem === item && styles.pressedOptionButton,
                index === data.length - 1 && {
                  borderBottomEndRadius: 15,
                  borderBottomStartRadius: 15,
                },
              ]}>
              <Text
                style={[
                  styles.optionText,
                  pressedItem === item && styles.pressedOptionText,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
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
          <Text
            style={[
              styles.selectedText,
              selectedItem === placeholder && { color: AppColors.grey },
            ]}>
            {selectedItem}
          </Text>
          {/* Add rotation style based on dropdown visibility */}
          <Image
            source={AppImage.Dropdown}
            style={[
              styles.dropdownIcon,
              isDropdownVisible && { transform: [{ rotate: '180deg' }] },
            ]}
          />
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
    backgroundColor:"white"

  },
  dropdownHeaderActive: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 0,
    justifyContent: 'space-between',
  },
  selectedText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  dropdownIcon: {
    width: 10,
    height: 6,
    resizeMode: 'contain',
    transition: 'transform 0.2s', // Optional: Adds a smooth transition when rotating the icon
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
    backgroundColor: AppColors.blue, // Set background color to blue when pressed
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

export default DropdownComponent;
