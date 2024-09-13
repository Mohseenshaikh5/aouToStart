import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
} from 'react-native';
import AppFonts from '../../Constant/AppFonts';
import {Dimensions} from 'react-native';
import AppImage from '../../Constant/AppImage';
import {useNavigation} from '@react-navigation/native';
const {width, height} = Dimensions.get('window');
const initialFilterData = [
  {
    category: 'Group',
    options: [
      {id: '1', label: 'D1', checked: false},
      {id: '2', label: 'D2', checked: false},
      {id: '3', label: 'D3', checked: false},
    ],
  },

  {category: 'Passengers', options: [{id: 'B1', label: 'B1', checked: false}]},
  {category: 'Doors', options: [{id: 'C', label: 'C', checked: false}]},
  {category: 'Suitcase', options: [{id: 'C1', label: 'C1', checked: false}]},
  {
    category: 'Transmission',
    options: [
      {id: 'D', label: 'Automatic', checked: false},
      {id: 'D', label: 'Manual', checked: false},
    ],
  },
  {
    category: 'Fuel Type',
    options: [
      {id: 'D1', label: 'Petrol', checked: false},
      {id: 'D1', label: 'Diesel', checked: false},
      {id: 'D1', label: 'Electric', checked: false},
    ],
  },
];

const FilterScreen = () => {
  const navigation = useNavigation();

  const [filters, setFilters] = useState(initialFilterData);
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0); // Track which tab is selected

  const toggleCheckbox = optionIndex => {
    const updatedFilters = [...filters];
    const option = updatedFilters[selectedCategoryIndex].options[optionIndex];
    option.checked = !option.checked;
    setFilters(updatedFilters);
  };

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

  // Render the options based on selected tab
  const renderFilterOptions = () => (
    <View style={styles.filterCategory}>
      {filters[selectedCategoryIndex].options.map((option, optionIndex) => (
        <View key={option.id} style={styles.optionRow}>
          <TouchableOpacity
            style={styles.customCheckbox}
            onPress={() => toggleCheckbox(optionIndex)}>
            {option.checked && (
              <Image
                source={AppImage.checkTick}
                style={{width: 18, height: 16, resizeMode: 'contain'}}
              />
            )}
          </TouchableOpacity>
          <Text style={styles.optionText}>{option.label}</Text>
        </View>
      ))}
    </View>
  );

  // Render tabs for categories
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
                    source={AppImage.checkTick}
                    style={{width: 18, height: 16, resizeMode: 'contain'}}
                  />
                )}
              </TouchableOpacity>
              <Text style={styles.optionText}>{item.label}</Text>
            </View>
          )}
          keyExtractor={item => item.id}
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
  filterCategory: {
    alignItems: 'center',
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
  checkedBox: {
    width: 12,
    height: 12,
    backgroundColor: '#007AFF',
  },
  optionText: {
    fontSize: 14,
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
