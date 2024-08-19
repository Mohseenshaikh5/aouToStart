// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Screen3 = ({navigation,route}) => {
//     const conf=route?.params?.conf
//     const item=route?.params?.item
//   return (
//     <View>
//       <Text>Screen3{conf}</Text>
//       <Text>Screen3{item}</Text>
//     </View>
//   )
// }

// export default Screen3

// const styles = StyleSheet.create({})
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Screen3 = ({ route }) => {
//   const { conf, item } = route.params; // Access the passed object and conf parameter
const item=route?.params?.
  return (
    <View>
      <Text>Screen3{conf}</Text>
      <Text>ID: {item.id}</Text>
      <Text>Name: {item.name}</Text>
      <Text>Message: {item.message}</Text>
    </View>
  );
};

export default Screen3;

const styles = StyleSheet.create({
 

});
