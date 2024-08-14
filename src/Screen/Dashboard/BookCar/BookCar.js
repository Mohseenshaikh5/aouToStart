import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import AppImage from '../../../Constant/AppImage'

const BookCar = () => {
  return (
    <View>
      <View style={styles.textWrapper}>
            <Text style={styles.text}>Add Home country Driving License</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </View>
    
  )
}

export default BookCar

const styles = StyleSheet.create({})