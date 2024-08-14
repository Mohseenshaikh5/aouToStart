
import React, { useState } from 'react'
import { View, Text, StyleSheet, Switch} from 'react-native'
import CountryPicker, { Flag } from 'react-native-country-picker-modal'

const styles = StyleSheet.create({
  // ...
})
 
export default function Country() {
  const [countryCode, setCountryCode] = useState('IN')
  const [country, setCountry] = useState(null)
  const [withCountryNameButton, setWithCountryNameButton] = useState(
    true,
  )
  const [withFlag, setWithFlag] = useState(true)
  const [withEmoji, setWithEmoji] = useState(true)
  const [withFilter, setWithFilter] = useState(true)
  const [withAlphaFilter, setWithAlphaFilter] = useState(true)
  const [withCallingCode, setWithCallingCode] = useState(true)
  const onSelect = (country) => {
    setCountryCode(country.cca2)
    setCountry(country)
  }
  
  const Option=({title,value,onValueChange})=>{
    return(
      <View style={{padding:10,margin:5,backgroundColor:'lightgrey'}}>
        <Text>{title}</Text>
      <Switch
      // trackColor={{false: '#767577', true: '#81b0ff'}}
      // thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
      // ios_backgroundColor="#3e3e3e"
      onValueChange={onValueChange}
      value={value}
    />
    </View>
    )
  }
  return (
    <View style={styles.container}>
      {/* <Text style={styles.welcome}>Welcome to Country Picker !</Text>
      <Option
        title='With country name on button'
        value={withCountryNameButton}
        onValueChange={setWithCountryNameButton}
      />
         
      <Option title='With flag' value={withFlag} onValueChange={setWithFlag} />
      <Option
        title='With emoji'
        value={withEmoji}
        onValueChange={setWithEmoji}
      />
      <Option
        title='With filter'
        value={withFilter}
        onValueChange={setWithFilter}
      />
      <Option
        title='With calling code'
        value={withCallingCode}
        onValueChange={setWithCallingCode}
      />
      <Option
        title='With alpha filter code'
        value={withAlphaFilter}
        onValueChange={setWithAlphaFilter}
      /> */}
      <CountryPicker
        {...{
          countryCode,
          withFlag:true,
          withCountryNameButton:false,
          withAlphaFilter:true,
          withCallingCode:true,
          withEmoji:true,
          onSelect:(country)=>{
            setCountryCode(country.cca2)
            setCountry(country)
          }
          // onSelect,
        }}
        visible={false}
      />
      <Text style={styles.instructions}>Press on the flag to open modal</Text>
      {country !== null && (
        <Text style={styles.data}>{JSON.stringify(country, null, 2)}</Text>
      )}
    </View>
  )
}
