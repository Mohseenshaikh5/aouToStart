// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Screen2 = ({navigation,route}) => {
//     const item=route?.params?.item
    
//   return (
//     <View>
//       <Text onPress={()=>{
//         navigation.navigate('Screen3',{conf:'Hello from Screen2',item})
//       }}>Screen2{item}</Text>
//     </View>
//   )
// }

// export default Screen2

// const styles = StyleSheet.create({})
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Screen2 = ({ route, navigation })=>{
  const item = route?.params?.item
//   const conf=route?.params?.conf

  return (
    <View>
      <Text>Name: {item.name}</Text>
      <Text>Message: {item.message}</Text>
      <Text onPress={() => {
        navigation.navigate('Screen3', { conf:"Hello From Screen 2",item });
      }}>Screen2</Text>
    </View>
  );
};

export default Screen2;

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    color: 'blue',
  },
});
