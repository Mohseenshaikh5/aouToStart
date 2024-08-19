// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Screen1 = ({navigation}) => {
//   return (
//     <View>
//       <Text onPress={()=>{
//         navigation.navigate('Screen2', 
//             { item: 'Hello from Screen1' });
//  }}>Screen1</Text>
      
      
//     </View>
//   )
// }

// export default Screen1

// const styles = StyleSheet.create({})
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Screen1 = ({ navigation }) => {
  const Object = {
    id: 1,
    name: 'reactnative',
    message: 'Hello from Screen1',
  };

  return (
    <View>
      <Text
        onPress={() => {
          navigation.navigate('Screen2',{item:Object});
        }}>Screen1</Text>
    </View>
  );
};

export default Screen1;

const styles = StyleSheet.create({
  
});
