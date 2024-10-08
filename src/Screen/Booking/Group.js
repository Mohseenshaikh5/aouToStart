import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AppFonts from '../../Constant/AppFonts'
import AppImage from '../../Constant/AppImage'
const filterdata = [
  { id: '1', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Compact' },
  { id: '2', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Economy' },
  { id: '3', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Mid-Size' },
  { id: '4', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Small SUV' },
  { id: '5', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Large' },
  { id: '6', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Family' },
  { id: '7', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Premium' },
  { id: '8', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Chiller, Refrigerated Vans and Truck' },
  { id: '9', image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Pick-Up, Panel Vans and Trucks' },
  { id: '10',image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Mini Vans' },
  { id: '11',image1: AppImage.Rectangle, image2: AppImage.smallbus, text: 'Buses' },
   { id: '12',image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Mid Size SUV' },
  { id: '13',image1: AppImage.Rectangle, image2: AppImage.smallcar, text: 'Electric Vehicle' },
];

const Group = ({navigation}) => {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelect = (id) => {
    setSelectedId(id); // Select one item at a time
  };

  const handleClearSelection = () => {
    setSelectedId(null); // Clear selection when "Clear" is pressed
  };

  const renderFilterItem = ({ item }) => (
    <View style={{flex:1}}>
    
      <View style={styles.filterItem}>

        <View style={styles.rectangleContainer}>
          {/* Rectangle Image */}
          <TouchableOpacity onPress={() => handleSelect(item.id)}>
          <Image source={item.image1} style={styles.img} />
          {/* Conditionally render the checkmark inside the rectangle if selected */}
          {selectedId === item.id && <Image source={AppImage.checkTick} style={styles.checkTick} />}
        
        </TouchableOpacity>
        </View>
      <View style={{flexDirection:'row',gap:10 ,
    alignItems: 'center',}}>
        <Image source={item.image2} style={styles.car} />
       
        <Text style={selectedId === item.id ? styles.selectedText : styles.text}>{item.text}</Text>
        {/* <Text>{item.text}</Text> */}
        </View>
      </View>

      {/* Red line below the item */}
      <View style={{ height: 1, width: '100%', backgroundColor: '#E7E7E9', marginTop: 10 }} />
    
    </View>
  );

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Filters</Text>
          <TouchableOpacity style={styles.clearAll} onPress={handleClearSelection}>
            <Text style={styles.clearAllText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filterdata}
        renderItem={renderFilterItem}
        keyExtractor={(item) => item.id}
        extraData={selectedId} // ensures FlatList re-renders when selectedId changes
      />
        <View style={styles.footer}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
    
  );
};

export default Group;

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 12,
    color: '#000000',
    fontFamily: AppFonts.RubikMedium,
  },
  clearAll: {
    justifyContent: 'center',
  },
  clearAllText: {
    fontSize: 12,
    color: '#FF0101',
    fontFamily: AppFonts.RubikMedium,
  },
  img: {
    height: 18, // Adjust the size of the rectangle
    width: 18,
    resizeMode: 'contain',
  },
  car: {
    height: 16,
    width: 31,
    resizeMode: 'contain',
  },
  filterItem: {
    flexDirection: 'row',
    gap: 15,
    marginLeft: 40,
    marginTop: 10,
    alignItems: 'center',
  },
  rectangleContainer: {
    position: 'relative', // To allow positioning of the checkmark over the rectangle
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkTick: {
    position: 'absolute', // Position checkmark inside the rectangle
    height: 22,
    width: 18,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 12,
    color: '#000000',
    fontWeight:'500',
    fontFamily: AppFonts.RubikRegular,
  },
  selectedText: {
    fontSize: 12,
    color: '#000000',
    fontWeight:'700',
    fontFamily: AppFonts.RubikRegular,
  },
  rectangleContainer: {
    position: 'relative', // To allow positioning of the checkmark over the rectangle
    justifyContent: 'center',
    alignItems: 'center',
   
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  closeButton: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: '45%',
    height: 30,
    borderWidth:1,
    borderColor:'#E7E7E9'
  },
  closeButtonText: {
    fontSize: 12,
    color: '#000',
    fontFamily: AppFonts.RubikMedium,
  },
  applyButton: {
    backgroundColor: '#349FD8',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: '45%',
    height: 30,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
});
