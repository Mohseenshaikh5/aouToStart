import React, { useState, useEffect } from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { View, TextInput, StyleSheet } from 'react-native';

const EditableDropdown = () => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [items, setItems] = useState([
    { label: 'Option 1', value: 'Option 1' },
    { label: 'Option 2', value: 'Option 2' },
    { label: 'Option 3', value: 'Option 3' },
    { label: 'Option 4', value: 'Option 4' },
  ]);

  useEffect(() => {
    if (value === '') {
      setItems([
        { label: 'Option 1', value: 'Option 1' },
        { label: 'Option 2', value: 'Option 2' },
        { label: 'Option 3', value: 'Option 3' },
        { label: 'Option 4', value: 'Option 4' },
      ]);
    } else {
      const filteredItems = items.filter(item =>
        item.label.toLowerCase().includes(value.toLowerCase())
      );
      setItems(filteredItems);
    }
  }, [value]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter or select an option"
        value={value}
        onChangeText={text => setValue(text)}
        style={styles.input}
        onFocus={() => setOpen(true)} // Open dropdown when input is focused
      />
      {open && (
        <DropDownPicker
          open={open}
          value={value}
          items={items}
          setOpen={setOpen}
          setValue={setValue}
          setItems={setItems}
          placeholder="Select an option"
          searchable={false} // Disable search since input handles it
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropdownContainer}
          onChangeValue={val => setValue(val)}
          listMode="SCROLLVIEW"
          onClose={() => setOpen(false)} // Close dropdown on selection or blur
          textStyle={styles.dropdownText}
          zIndex={1000} // Ensure dropdown is above other elements
          closeAfterSelecting={true} // Close after selection
        />
      )}
    </View>
  );
};

export default EditableDropdown;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingLeft: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginTop: 5,
    backgroundColor: '#fff',
  },
  dropdownContainer: {
    borderColor: '#ddd',
    borderRadius: 8,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
});
