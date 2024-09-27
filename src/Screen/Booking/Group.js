
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AppFonts from '../../Constant/AppFonts'
const filterdata=[
    {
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
}]


const Filter = () => {
    const [filters, setFilters] = useState(filterdata);



  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Filters</Text>
          <TouchableOpacity style={styles.clearAll}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      
      </View>


    </View>
  )
}

export default Filter

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1, 
    backgroundColor: '#FFFFFF',
  },
  container: {
    width: '100%', 
    // backgroundColor: '#FFFFFF',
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
  filterCategoryContainer: {
    padding: 15,
  },
})
