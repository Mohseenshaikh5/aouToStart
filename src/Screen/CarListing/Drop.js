import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';
import { useNavigation } from '@react-navigation/native';

const categories = [
  'All',
  'Economy Cars',
  'Mid-Size Cars',
  'Small SUVs',
  'Large SUVs',
  'Family Cars',
  'Premium Cars',
  'Chiller, Refrigerated Vans and Trucks',
  'Mini Buses',
  'Buses',
  'Mid Size SUV',
  'Electric Vehicle',
  // Duplicate items removed for brevity
];

const Dropdown = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Choose Your Preferred Car');
  const [pressedItem, setPressedItem] = useState(null); // Track the currently pressed item
  const navigation = useNavigation();

  const handleSelect = (category) => {
    setSelectedCategory(category);
    setDropdownVisible(false);
  };

  const renderDropdown = () => {
    if (!isDropdownVisible) return null;

    return (
      <View style={styles.dropdown}>
        <FlatList
          data={categories}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPressIn={() => setPressedItem(item)} // Detect press in
              onPressOut={() => setPressedItem(null)} // Detect press out
              onPress={() => handleSelect(item)} // Handle selection
              activeOpacity={1} // Prevents dimming
              style={[
                styles.optionButton,
                pressedItem === item && styles.pressedOptionButton, // Apply pressed style
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  pressedItem === item && styles.pressedOptionText, // Change text color when pressed
                ]}
              >
                {item}
              </Text>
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
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={() => navigation.replace("MyDrawer")}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>
        
        {isDropdownVisible ? (
          <Image
            source={AppImage.Roundsearch}
            style={{ width: 30, height: 30, resizeMode: 'contain', marginLeft: 10 }}
          />
        ) : null}

        <TouchableOpacity
          onPress={() => setDropdownVisible(!isDropdownVisible)}
          style={[
            styles.dropdownButton,
            !isDropdownVisible && { borderRadius: 20 }, // Conditional styling
          ]}
        >
          <Text style={styles.selectedText}>{selectedCategory}</Text>
          <Image source={AppImage.Filter} style={styles.dropdownImage} />
        </TouchableOpacity>

        {!isDropdownVisible ? (
          <Image
            source={AppImage.Roundsearch}
            style={{ width: 30, height: 30, resizeMode: 'contain', marginLeft: 10 }}
          />
        ) : null}
      </View>

      {renderDropdown()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    width: '100%',
    paddingBottom: 10,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#E7E7E9',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    backgroundColor: '#fff',
    width: '85%',
    justifyContent: 'space-between',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginLeft: 10,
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
    backgroundColor: '#fff',
    borderColor: '#E7E7E9',
    borderWidth: 1,
    borderRadius: 5,
    width: '85%',
    position: 'absolute',
    top: 60,
    zIndex: 1000,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginLeft: 67,
    marginTop: -10,
    paddingBottom: 10,
  },
  optionButton: {
    padding: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
  pressedOptionButton: {
    backgroundColor: AppColors.blue, // Set background color when pressed
  },
  optionText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  pressedOptionText: {
    color: 'white', // Set text color to white when pressed
  },
  icon: {
    width: 17,
    height: 15,
    resizeMode: 'contain',
  },
});

export default Dropdown;
