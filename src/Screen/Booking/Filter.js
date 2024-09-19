import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import AppFonts from '../../Constant/AppFonts'; // Assuming custom fonts are defined here
import AppImage from '../../Constant/AppImage'; // Assuming custom images are defined here
import {useNavigation} from '@react-navigation/native';

const {width, height} = Dimensions.get('window');

// Filter data with unique IDs for each option
const initialFilterData = [
  {
    category: 'Group',
    options: [
      {id: 'group1', label: 'B', checked: false},
      {id: 'group2', label: 'B1', checked: false},
      {id: 'group3', label: 'C', checked: false},
      {id: 'group4', label: 'C1', checked: false},
      {id: 'group5', label: 'D', checked: false},
      {id: 'group6', label: 'D1', checked: false},
      {id: 'group7', label: 'D2', checked: false},
      {id: 'group8', label: 'D3', checked: false},
      {id: 'group9', label: 'D4', checked: false},
      {id: 'group10', label: 'E', checked: false},
      {id: 'group11', label: 'E1', checked: false},
      {id: 'group12', label: 'E2', checked: false},
      {id: 'group13', label: 'E3', checked: false},
      {id: 'group14', label: 'E4', checked: false},
      {id: 'group15', label: 'E5', checked: false},

    
      
    ],
  },
  {
    category: 'Passengers',
    options: [
      {id: 'passenger1', label: '4', checked: false},
      {id: 'passenger2', label: '5', checked: false},
      {id: 'passenger3', label: '6', checked: false},
      {id: 'passenger4', label: '7', checked: false},
      {id: 'passenger5', label: '8', checked: false},
      {id: 'passenger6', label: '9', checked: false},
      {id: 'passenger7', label: '10', checked: false},
      {id: 'passenger8', label: '11', checked: false},
      {id: 'passenger9', label: '12', checked: false},
      {id: 'passenger10', label: '13', checked: false},
    ],
  },
  {
    category: 'Doors',
    options: [
      {id: 'doors1', label: '4', checked: false},
      {id: 'doors2', label: '5', checked: false},
    ],
  },
  {
    category: 'Suitcase',
    options: [
      {id: 'suitcase1', label: '2', checked: false},
      {id: 'suitcase2', label: '3', checked: false},
      {id: 'suitcase3', label: '4', checked: false},
      {id: 'suitcase4', label: '5', checked: false},
      {id: 'suitcase5 ', label: '6', checked: false},
    ],
  },
  {
    category: 'Transmission',
    options: [
      {id: 'transmission1', label: 'Automatic', checked: false},
      {id: 'transmission2', label: 'Manual', checked: false},
    ],
  },
  {
    category: 'Fuel Type',
    options: [
      {id: 'fuel1', label: 'Petrol', checked: false},
      {id: 'fuel2', label: 'Diesel', checked: false},
      {id: 'fuel3', label: 'Electric', checked: false},
    ],
  },
];

const FilterScreen = () => {
  const navigation = useNavigation();

  const [filters, setFilters] = useState(initialFilterData);
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0); // Track which tab is selected

  // Toggle checkbox for an option
  const toggleCheckbox = optionIndex => {
    const updatedFilters = [...filters];
    const option = updatedFilters[selectedCategoryIndex].options[optionIndex];
    option.checked = !option.checked;
    setFilters(updatedFilters);
  };

  // Clear all filters
  const clearAllFilters = () => {
    const clearedFilters = filters.map(filter => ({
      ...filter,
      options: filter.options.map(option => ({
        ...option,
        checked: false, // Reset all checkboxes to unchecked
      })),
    }));
    setFilters(clearedFilters);
  };

  // Render filter tabs
  const renderTabs = () => (
    <View style={styles.tabContainer}>
      {filters.map((filter, index) => (
        <TouchableOpacity
          key={filter.category}
          style={[
            styles.tab,
            selectedCategoryIndex === index && styles.selectedTab, // Highlight selected tab
          ]}
          onPress={() => setSelectedCategoryIndex(index)}>
          <Text
            style={[
              styles.tabText,
              selectedCategoryIndex === index && styles.selectedTabText, // Highlight selected tab text
            ]}>
            {filter.category}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  // Render options for the selected category
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Filters</Text>
        <TouchableOpacity onPress={clearAllFilters} style={styles.clearAll}>
          <Text style={styles.clearAllText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <View style={{flexDirection: 'row'}}>
        {renderTabs()}

        <FlatList
          data={filters[selectedCategoryIndex].options}
          renderItem={({item, index}) => (
            <View style={styles.optionRow}>
              <TouchableOpacity
                style={styles.customCheckbox}
                onPress={() => toggleCheckbox(index)}>
                {item.checked && (
                  <Image
                    source={AppImage.checkTick} // Assuming you have this check icon
                    style={{width: 18, height: 16, resizeMode: 'contain'}}
                  />
                )}
              </TouchableOpacity>
              {/* Conditional fontFamily based on whether the item is checked */}
              <Text
                style={[
                  styles.optionText,
                  item.checked ? styles.selectedText : styles.unselectedText,
                ]}>
                {item.label}
              </Text>
            </View>
          )}
          keyExtractor={item => item.id}
          ListFooterComponent={()=><View style={{padding:50}}/>}
          style={styles.flatList}
        />
      </View>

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

// StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
    fontFamily: AppFonts.RubikMedium, // Assuming custom fonts
  },
  clearAll: {
    justifyContent: 'center',
  },
  clearAllText: {
    fontSize: 12,
    color: '#FF0101',
    fontFamily: AppFonts.RubikMedium,
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    backgroundColor: '#F5F6F7',
    flex: 1,
    height: height,
  },
  tab: {
    paddingVertical: 10,
    paddingLeft: 20,
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#E7E7E9',
  },
  selectedTab: {
    backgroundColor: 'white',
  },
  tabText: {
    fontSize: 12,
    color: '#000000',
    fontFamily: AppFonts.RubikMedium,
  },
  selectedTabText: {
    fontFamily: AppFonts.RubikBold,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingLeft: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E7E7E9',
  },
  customCheckbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#E7E7E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  optionText: {
    fontSize: 12,

    color: '#000000',
  },
  selectedText: {
    fontFamily: AppFonts.MontserratSemiBold, // Font for selected checkbox
  },
  unselectedText: {
    fontFamily: AppFonts.MontserratMedium, // Font for unselected checkbox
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

export default FilterScreen;
