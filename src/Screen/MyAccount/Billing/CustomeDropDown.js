
// import { StyleSheet, View } from 'react-native';
// import React from 'react';

// const CustomeDropDown = () => {
//   return (
//     <View style={styles.Container}> 
//       <View style={styles.box}>
//         {/* You can add content here */}
//       </View>
//     </View>
//   );
// }

// export default CustomeDropDown;

// const styles = StyleSheet.create({
//   Container: {
//     flex: 1,
   
//     alignItems: 'center', 
   
//   },
//   box: {
//     width: '95%', 
//     backgroundColor: 'gray',
//     margin: 20,
//     padding:10,
//     borderRadius:10
    
//   },
// });
// import React, { useState } from 'react';
// import { StyleSheet, View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
// import AppColors from '../../../Constant/AppColors';

// const CustomeDropDown = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [countries] = useState([
//     'United States',
//     'Canada',
//     'United Kingdom',
//     'Australia',
//     'India',
//     'China',
//     'Japan',
//     'Germany',
//     'France',
//     'Brazil',
//     // Add more countries as needed
//   ]);

//   const filteredCountries = countries.filter(country =>
//     country.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <View style={styles.Container}>
//       <View style={styles.box}>
//         <TextInput
//           style={styles.searchBar}
//           placeholder="Search for a country..."
//           value={searchTerm}
//           onChangeText={setSearchTerm}
//         />
//         <FlatList
//           data={filteredCountries}
//           keyExtractor={(item) => item}
//           renderItem={({ item }) => (
//             <TouchableOpacity style={styles.item}>
//               <Text style={styles.itemText}>{item}</Text>
//             </TouchableOpacity>
//           )}
//         />
//       </View>
//     </View>
//   );
// }

// export default CustomeDropDown;

// const styles = StyleSheet.create({
//   Container: {
//     flex: 1,
//     alignItems: 'center',
    
//   },
//   box: {
//     width: '95%',
//     backgroundColor: 'gray',
//     margin: 15,
//    padding: 10,
//     borderRadius: 10,
   
//   },
//   searchBar: {
//     // height: 40,
//     // borderColor: 'black',
//     // borderWidth: 1,
//     // borderRadius: 5,
//     // paddingHorizontal: 10,
//     marginBottom: 0,
//     // backgroundColor: 'white',
//   },
//   item: {
//     paddingVertical: 10,
//     paddingHorizontal: 10,
//     borderTopColor:AppColors.blue,
//     borderTopWidth:1,
//   },
//   itemText: {
//     fontSize: 16,
//   },
// });
import React, { useState } from 'react';
import { StyleSheet, View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
import AppColors from '../../../Constant/AppColors';

const CustomeDropDown = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null); 
  const [isDorpDownVisible,setIsDorpDownVisible]=useState(false)
  const [countries] = useState([
    'United States',
    'Canada',
    'United Kingdom',
    'Australia',
    'India',
    'China',
    'Japan',
    'Germany',
    'France',
    'Brazil',
    
  ]);

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <View style={styles.Container}>
          <View style={[styles.box,{marginBottom:0,height:40,justifyContent:'center'}]}>
          <Text
          onPress={()=>{setIsDorpDownVisible(!isDorpDownVisible)}}
          style={[{backgroundColor:'red',  borderRadius: 5,
            paddingHorizontal: 10,
            // marginBottom: 10,
            backgroundColor: 'white',}]}
        >{selectedCountry??"Select country..."}</Text>

          </View>
         {isDorpDownVisible&&
      <View style={[styles.box,{marginTop:0,position:'absolute',top:55}]}>
  
        <TextInput
          style={styles.searchBar}
          placeholder="Search for a country..."
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <FlatList
          data={filteredCountries}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.item,
                {
                  backgroundColor: selectedCountry === item ? AppColors.blue : AppColors.Line,
                },
              ]}
              onPress={() => {
                setSelectedCountry(item)
                setIsDorpDownVisible(!isDorpDownVisible)
              }} // Update selected country
            >
              <Text
                style={[
                  styles.itemText,
                  {
                    color: selectedCountry === item ? AppColors.white : AppColors.black,
                  },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>}
    </View>
  );
}

export default CustomeDropDown;

const styles = StyleSheet.create({
  Container: {
    // flex: 1,
    alignItems: 'center',

  },
  box: {
    width: '95%',
    backgroundColor:AppColors.white,
    margin: 15,
    // padding: 10,
    borderRadius: 10,
    borderWidth:1,
    borderColor:AppColors.blue,
    overflow:'hidden'
    
  },
  searchBar: {
    height: 40,
    // borderColor: 'black',
    // borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    // marginBottom: 10,
    backgroundColor: 'white',
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderTopColor: AppColors.blue,
    borderTopWidth: 1,
  },
  itemText: {
    fontSize: 12,
    fontWeight:'500'
  },
});
