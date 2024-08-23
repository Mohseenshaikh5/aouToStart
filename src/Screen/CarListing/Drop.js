import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';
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
];

const Dropdown = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Choose Your Preferred Car');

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
            <TouchableOpacity onPress={() => handleSelect(item)} style={styles.optionButton}>
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
        <View style={{flexDirection:"row",alignItems:"center"}}>
      <TouchableOpacity onPress={() => setDropdownVisible(!isDropdownVisible)}
        style={[
            styles.dropdownButton,
            !isDropdownVisible && { borderRadius: 20 }, // Conditional styling
          ]}>
        <Text style={styles.selectedText}>{selectedCategory}</Text>
        <Image
          source={AppImage.Filter} // Replace with your image link
          style={styles.dropdownImage}
        />
      </TouchableOpacity>
      <Image source={AppImage.Roundsearch} style={{width:30,height:30,resizeMode:"contain",marginLeft:10}}/>
      </View>

      {renderDropdown()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    alignItems: 'center',
    width: '100%',
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#E7E7E9',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    backgroundColor: '#fff',
    width: '90%',
    justifyContent: 'space-between',
    borderTopLeftRadius:20,
    borderTopRightRadius:20
  },
  selectedText: {
    fontSize: 12,
    color:AppColors.Tab,
    fontFamily:AppFonts.RubikMedium
  },
  dropdownImage: {
    width: 24,
    height: 21,
    marginLeft: 10,
    resizeMode:"contain"
  },
  dropdown: {
   marginTop:-8,
    backgroundColor: '#fff',
    borderColor: '#E7E7E9',
    borderWidth: 1,
    borderRadius: 5,
    width: '90%',
    position: 'absolute',
    top: 60, // Adjust based on your layout
    zIndex: 1000,
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20,
    left:9
  },
  optionButton: {
    padding: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 12,
    color:AppColors.Tab,
    fontFamily:AppFonts.RubikMedium
  },
});

export default Dropdown;
