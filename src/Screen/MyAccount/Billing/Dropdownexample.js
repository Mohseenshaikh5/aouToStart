import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import AppColors from '../../../Constant/AppColors';
import AppFonts from '../../../Constant/AppFonts';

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
      <View style={styles.dropdown}>
        <FlatList
          data={data}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPressIn={() => setPressedItem(item)}
              onPressOut={() => setPressedItem(null)}
              onPress={() => handleSelect(item)}
              style={[
                styles.optionButton,
                pressedItem === item && styles.pressedOptionButton,
                index === data.length - 1 && {
                  borderBottomEndRadius: 15,
                  borderBottomStartRadius: 15,
                },
              ]}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
          style={{ maxHeight: 200 }} // Adjust height if necessary
        />
      </View>
    );
  };

  return (
    <View style={{ marginBottom: 0 }}>
      <View
        style={[
          styles.inputContainer,
          isDropdownVisible && { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        ]}
      >
        <TouchableOpacity
          onPress={() => setDropdownVisible(!isDropdownVisible)}
          style={styles.dropdownButton}
        >
          <Text
            style={[
              styles.selectedText,
              selectedItem === placeholder && { color: AppColors.grey },
            ]}
          >
            {selectedItem}
          </Text>
        </TouchableOpacity>
      </View>
      {renderDropdown()}
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownButton: {
    height: 35,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  dropdown: {
    backgroundColor: '#E8E8E8',
    borderColor: '#1B3D6B',
    borderWidth: 1,
    borderRadius: 5,
    width: '100%',
    position: 'absolute',
    top: 35,
    zIndex: 1000,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    maxHeight: 200, // Adjust as necessary
  },
  optionButton: {
    padding: 10,
    borderBottomColor: '#1B3D6B',
    borderBottomWidth: 1,
  },
  pressedOptionButton: {
    backgroundColor: AppColors.blue,
  },
  optionText: {
    fontSize: 12,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
  },
  inputContainer: {
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 20,
  },
});

export default DropdownComponent;
