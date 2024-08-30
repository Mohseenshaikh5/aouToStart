import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import AppFonts from '../../../Constant/AppFonts';
import AppImage from '../../../Constant/AppImage';
import AppColors from '../../../Constant/AppColors';

const CustomTextDrop = ({
  data,
  placeholder,
  title,
  textInputWidth,
  onChangeText,
  keyboard,
}) => {
  const [drop, setDrop] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const [filteredData, setFilteredData] = useState(data);
  const [prevTextLength, setPrevTextLength] = useState(0);

  const handleInputChange = text => {
    setSelectedItem(text);

    if (text.length < prevTextLength) {
      // If text is being deleted or backspace is pressed, show all items
      setFilteredData(data);
      setDrop(true);
    } else if (text.trim() !== '') {
      // Filter items based on the input text
      const filteredItems = data.filter(item =>
        item.label.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredData(filteredItems);
      setDrop(true);
    } else {
      // If the text input is cleared, show all items
      setFilteredData(data);
      setDrop(false);
    }

    setPrevTextLength(text.length);

    // Call the parent's onChangeText prop if provided
    if (onChangeText) {
      onChangeText(text);
    }
  };

  const handleItemPress = item => {
    setSelectedItem(item.label);
    setDrop(false);

    // Optionally, trigger onChangeText if needed
    if (onChangeText) {
      onChangeText(item.label);
    }
  };

  const handleCloseDropdown = () => {
    setDrop(false);
  };

  return (
    <View style={[styles.container, {width: textInputWidth || null}]}>
      <View
        style={{
          marginBottom: 5,
          borderColor: AppColors.blue,
          borderWidth: 1,
          borderRadius: 12,
          paddingHorizontal: 20,
        }}>
        <View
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
        </View>

        <TextInput
          onFocus={() => setDrop(true)}
          value={selectedItem}
          onChangeText={handleInputChange}
          placeholder={placeholder}
          keyboardType={keyboard}
          placeholderStyle={styles.placeholderStyle}
          style={styles.input}
          placeholderTextColor={'#CBCBCB'}
        />
      </View>
      {drop && (
        <View style={styles.dropdown}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={handleCloseDropdown}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
          {filteredData.map(item => (
            <TouchableOpacity
              key={item.label}
              style={styles.dropdownItem}
              onPress={() => handleItemPress(item)}>
              <Text style={styles.dropdownItemText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

export default CustomTextDrop;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  textInput: {
    height: 40,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 5,
    marginTop: 5,
    color: '#79266a',
    width: '100%',
  },
  placeholderStyle: {
    color: '#051B26',
    fontFamily: AppFonts.popinRegular,
    fontSize: 14,
  },
  dropdown: {
    position: 'absolute',
    width: '100%',
    top: '100%',
    backgroundColor: '#E8E8E8',
    borderRadius: 10,
    zIndex: 1000,
    maxHeight: 200, // Optional: limit the dropdown height
    overflow: 'hidden',
    borderColor: '#1B3D6B',
    borderWidth: 1,
  },
  dropdownItem: {
    padding: 10, // Increased padding for better touch experience
  },
  dropdownItemText: {
    fontSize: 12,
    fontFamily: AppFonts.popinRegular,
  },
  closeButton: {
    alignItems: 'flex-end',
    padding: 10,
  },
  closeButtonText: {
    fontSize: 12,
    color: 'red', // Color for the close button text
  },
  label: {
    fontSize: 10,
    color: AppColors.Blue,
    fontFamily: AppFonts.RubikRegular,
    paddingLeft: 3,
  },
  input: {
    color: AppColors.Tab,

    fontSize: 12,
    fontFamily: AppFonts.RubikSemiBold,
    paddingVertical: 10,
  },
});
