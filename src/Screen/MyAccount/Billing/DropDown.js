// import React, {useState} from 'react';
// import {View, Text, StyleSheet} from 'react-native';
// import DropDownPicker from 'react-native-dropdown-picker';
// import AppColors from '../../../Constant/AppColors';

// export default function DropDown({DropDownvalue, setDropDownValue,DropDownitems,placeholder}) {
//     const [DropDownopen, setDropDownOpen] = useState(false);
 

//     return (

//         // <View></View>
//                 <DropDownPicker
//                 style={[styles.input]}
//                     open={DropDownopen}
//                     value={DropDownvalue}
//                     items={DropDownitems}
//                     setOpen={setDropDownOpen}
//                     setValue={setDropDownValue}
//                     // setItems={setDropDownItems}
//                     placeholder={placeholder}
//                 />
       
//     );
// }
// const styles = StyleSheet.create({
//     input: {
//         // height: 50,
//         padding: 0,
//         backgroundColor: AppColors.red,
//         borderRadius: 20,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
//       },
    
// })
// import React, {useState} from 'react';
// import {StyleSheet, View} from 'react-native';
// // import DropDownPicker from 'react-native-dropdown-picker';
// import AppColors from '../../../Constant/AppColors';
// import { Dropdown } from 'react-native-element-dropdown';
// export default function DropDown({DropDownvalue, setDropDownValue, DropDownitems, placeholder}) {
//     const [DropDownopen, setDropDownOpen] = useState(false);

//     return (
//         <View  >
//         <Dropdown
//           style={[styles.input]}
//             // open={DropDownopen}
//             // value={DropDownvalue}
//             // items={DropDownitems}
//             // setOpen={setDropDownOpen}
//             // setValue={setDropDownValue}
//             placeholder={placeholder}
//             data={DropDownitems}
//             labelField="label"
//             valueField="value"
//             // value={value}
//             onChange={item => {
//                 setDropDownValue(item.value);
//             }}
//         />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     input: {
//         height: 35, // Adjust this for the input field height
//         padding: 0,
//         backgroundColor: AppColors.white,
//         borderRadius: 20,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
//         width:'100%'
//     },
//     // containerStyle: {
//     //     height: 40, // Adjust this for the container height
//     // },
//     // textStyle: {
//     //     backgroundColor: 'yellow',
//     //     padding: 0,
//     //     margin: 0,
//     // },
// });

// import React, { useState } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { Dropdown } from 'react-native-element-dropdown';

// const DropDown = () => {
//   const [value, setValue] = useState(null);
//   const data = [
//     { label: 'Item 1', value: '1' },
//     { label: 'Item 2', value: '2' },
//     { label: 'Item 3', value: '3' },
//     { label: 'Item 4', value: '4' },
//   ];

//   return (
//     <View style={styles.container}>
//       <Dropdown
//         style={styles.dropdown}
        // data={data}
        // labelField="label"
        // valueField="value"
        // placeholder="Select item"
        // value={value}
        // onChange={item => {
        //   setValue(item.value);
        // }}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//   },
//   dropdown: {
//     height: 30,
//     borderColor: 'gray',
//     borderWidth: 1,
//     borderRadius: 8,
//     paddingHorizontal: 8,
//   },
// });


// export default DropDown;
// import React, { useState } from 'react';
// import { StyleSheet, View, Image } from 'react-native';
// import AppColors from '../../../Constant/AppColors';
// import AppImage from '../../../Constant/AppImage'; // Import your images
// import { Dropdown } from 'react-native-element-dropdown';

// export default function DropDown({ DropDownvalue, setDropDownValue, DropDownitems, placeholder }) {
//     const [DropDownopen, setDropDownOpen] = useState(false);

//     return (
//         <View>
//             <Dropdown
//                 style={[styles.input]}
//                 placeholder={placeholder}
//                 data={DropDownitems}
//                 labelField="label"
//                 valueField="value"
//                 onChange={item => {
//                     setDropDownValue(item.value);
//                 }}
//                 renderRightIcon={() => (
//                     <Image
//                         source={AppImage.upcarret}  // Use your custom icon here
//                         style={styles.caretImage}
//                     />
//                 )}
//             />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     input: {
//         height: 35,
//         padding: 0,
//         backgroundColor: AppColors.white,
//         borderRadius: 20,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
//         width: '100%',
//     },
//     caretImage: {
//         width: 15,  // Adjust the width as needed
//         height: 15, // Adjust the height as needed
//         resizeMode: 'contain', // Keep the image aspect ratio
//     },
// });
// import React, { useState } from 'react';
// import { StyleSheet, View, Image } from 'react-native';
// import AppColors from '../../../Constant/AppColors';
// import AppImage from '../../../Constant/AppImage'; // Import your images
// import { Dropdown } from 'react-native-element-dropdown';

// export default function DropDown({ DropDownvalue, setDropDownValue, DropDownitems, placeholder }) {
//     const [selectedItem, setSelectedItem] = useState(null);   
//     return (
//         <View>
//             <Dropdown
//                 style={[styles.input,
//                 ]}
//                 placeholderStyle={styles.placeholderStyle}
//                 inputSearchStyle={styles.inputSearchStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 dropdownStyle={[styles.dropdownStyle,selectedItem === DropDownitems[DropDownitems.length - 1] 
//                     ? styles.dropDownOpen 
//                     : styles.dropDownClosed]}
//                 placeholder={placeholder}
//                 data={DropDownitems}
//                 labelField="label"
//                 valueField="value"
//                 value={DropDownvalue}
//                 search
//                  searchPlaceholder="Search..."
//                 //  activeColor='#1B3D6B'
//                 // onFocus={setOpen(true)}
//                 onChange={item => {
//                     setDropDownValue(item.value);
//                     setSelectedItem(item);
//                 }}
//                 renderRightIcon={() => (
//                     <Image
//                         source={AppImage.upcarret}  // Use your custom icon here
//                         style={styles.caretImage}
//                     />
//                 )}
//                 containerStyle={styles.dropdownContainer}
//                 itemContainerStyle={item => ({
//                     backgroundColor: selectedItem?.value == item.value ? '#1B3D6B' : 'transparent',
//                 })} 
//                  // Style for the dropdown list
//                 // itemTextStyle={styles.dropdownItemText}  // Style for the text in dropdown items
//                 itemTextStyle={item => ({
//                     ...styles.dropdownItemText,
//                     color: selectedItem?.value == item.value ? AppColors.white : AppColors.black,
//                 })} 
//             />

//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     input: {
//         height: 35,
//         padding: 0,
//         backgroundColor: AppColors.white,
//         borderRadius: 18,
//         borderTopLeftRadius:18,
//         borderTopRightRadius:18,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
//         width: '100%',
//         // borderBottomWidth:1,
//         // borderLeftWidth:1,
//         // borderRightWidth:1,
//         borderBottomColor:'black',
//         borderTopWidth:1,
//         borderLeftWidth:1,
//         borderRightWidth:1,
//     },
//     dropDownOpen:{
//         borderTopLeftRadius:18,
//         borderTopRightRadius:18,
//     },
//     dropDownClosed:{
//      borderTopLeftRadius:0,
//      borderTopRightRadius:0,
//      borderBottomLeftRadius:0,
//      borderBottomRightRadius:0
//     },
//     caretImage: {
//         width: 10,  // Adjust the width as needed
//         height: 12, // Adjust the height as needed
//         resizeMode: 'contain',
//         marginRight:8 // Keep the image aspect ratio
//     },
//     placeholderStyle: {
//         fontSize: 16,
//         paddingLeft:8
//       },
//     dropdownContainer: {
//         backgroundColor: AppColors.Line,
//         borderRadius: 15,
//         // borderBottomEndRadius:20,
//         // borderBottomStartRadius:20,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
//         // paddingLeft:8
//         // borderBottomColor:AppColors.red
//     },
//     dropdownItemText: {
//         color: AppColors.black, // Match the text color with your input text
//         paddingLeft:8,
//     },
//     dropdownItemText2:{
//         color: AppColors.white, // Match the text color with your input text
//         paddingLeft:8,
//     },
//     inputSearchStyle: {
//         height: 40,
//         fontSize:12,
//       },
//       selectedTextStyle: {
//         fontSize: 14,
//         paddingLeft:10,
//          color:AppColors.black
//       },
//       dropdownStyle:{
//         borderWidth:1,
//         backgroundColor:'gray',
//         borderTopWidth:0.8
//       }
// });

// import React, { useState } from 'react';
// import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
// import AppColors from '../../../Constant/AppColors';
// import AppImage from '../../../Constant/AppImage';
// import { Dropdown } from 'react-native-element-dropdown';

// export default function DropDown({ DropDownvalue, setDropDownValue, DropDownitems, placeholder }) {
//     return (
//         <View>
//             <Dropdown
//                 style={styles.input}
//                 placeholderStyle={styles.placeholderStyle}
//                 inputSearchStyle={styles.inputSearchStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 dropdownStyle={styles.dropdownStyle}
//                 placeholder={placeholder}
//                 data={DropDownitems}
//                 labelField="label"
//                 valueField="value"
//                 value={DropDownvalue}
//                 search
//                 searchPlaceholder="Search..."
//                 onChange={item => {
//                     setDropDownValue(item.value);
//                 }}
//                 renderRightIcon={() => (
//                     <Image
//                         source={AppImage.upcarret}  // Use your custom icon here
//                         style={styles.caretImage}
//                     />
//                 )}
//                 renderItem={(item) => (
//                     <TouchableOpacity
//                         style={[
//                             styles.itemContainer,
//                             { backgroundColor: DropDownvalue === item.value ? AppColors.blue : AppColors.white }
//                         ]}
//                         onPress={() => {
//                             setDropDownValue(item.value);
//                         }}
//                     >
//                         <Text style={[
//                             styles.itemText,
//                             { color: DropDownvalue === item.value ? AppColors.white : AppColors.black }
//                         ]}>
//                             {item.label}
//                         </Text>
//                     </TouchableOpacity>
//                 )}
//             />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     input: {
//         height: 35,
//         padding: 0,
//         backgroundColor: AppColors.white,
//         borderRadius: 20,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
//         width: '100%',
//         // borderBottomColor: 'black',
//         borderTopWidth: 1,
//         borderLeftWidth: 1,
//         borderRightWidth: 1,
//     },
//     caretImage: {
//         width: 10,  // Adjust the width as needed
//         height: 12, // Adjust the height as needed
//         resizeMode: 'contain',
//         marginRight: 8, // Keep the image aspect ratio
//     },
//     placeholderStyle: {
//         fontSize: 16,
//         paddingLeft: 8,
//     },
//     dropdownContainer: {
//         backgroundColor: AppColors.Line,
//         borderRadius: 20,
//         borderColor: AppColors.blue,
//         borderWidth: 1,
        
//     },
//     itemContainer: {
//         paddingVertical: 10,
//         paddingHorizontal: 12,
//     },
//     itemText: {
//         fontSize: 14,
//     },
//     inputSearchStyle: {
//         height: 40,
//         fontSize: 12,
//     },
//     selectedTextStyle: {
//         fontSize: 14,
//         paddingLeft: 10,
//         color: AppColors.black,
//     },
//     dropdownStyle: {
//         borderWidth: 1,
//         backgroundColor:AppColors.red,
        
//     },
// });
import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import AppColors from '../../../Constant/AppColors';
import AppImage from '../../../Constant/AppImage';
import { Dropdown } from 'react-native-element-dropdown';

export default function DropDown({ DropDownvalue, setDropDownValue, DropDownitems, placeholder }) {
    return (
        <View>
            <Dropdown
                style={styles.input}
                placeholderStyle={styles.placeholderStyle}
                // inputSearchStyle={styles.inputSearchStyle}
                selectedTextStyle={styles.selectedTextStyle}
                dropdownStyle={styles.dropdownStyle}
                inputSearchStyle={{margin:0,padding:0,backgroundColor:'white',borderColor:'white',height:30,paddingTop:5}}
                // SearchStyle={{backgroundColor:'red'}}
                placeholder={placeholder}
                data={DropDownitems}
                labelField="label"
                valueField="value"
                value={DropDownvalue}
                  search
                 searchPlaceholder="Search..."
               
                    
                containerStyle={[styles.dropdownContainer,{overflow:'hidden',backgroundColor:AppColors.white,padding:0,margin:0}]} // Ensure this is applied
                onChange={item => {
                    setDropDownValue(item.value);
                }}
                renderRightIcon={() => (
                    <Image
                        source={AppImage.upcarret}
                        style={styles.caretImage}
                    />
                )}
                renderItem={(item) => (
                    <TouchableOpacity
                        style={[
                            styles.itemContainer,
                            { backgroundColor: DropDownvalue === item.value ? AppColors.blue : AppColors.Dropdown }
                        ]}
                        onPress={() => {
                            setDropDownValue(item.value);
                        }}
                    >
                        <Text style={[
                            styles.itemText,
                            { color: DropDownvalue === item.value ? AppColors.white : AppColors.black }
                        ]}>
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                )}
            />
                    
                    {/* <View style={styles.separator} /> */}
        </View>
        
    );
}

const styles = StyleSheet.create({
    input: {
        height: 35,
        padding: 0,
        backgroundColor: AppColors.white,
        borderRadius: 20,
        borderColor: AppColors.blue,
         borderWidth: 1,
        width: '100%',
    },
    caretImage: {
        width: 10,
        height: 12,
        resizeMode: 'contain',
        marginRight: 8,
    },
    placeholderStyle: {
        fontSize:12,
        fontWeight:'500',
        paddingLeft: 8,
    },
    dropdownContainer: {
        backgroundColor: AppColors.white,
        borderRadius: 20,
     borderColor: AppColors.blue,
      borderWidth:1,
        marginTop:2,
        
        
        
    },
    itemContainer: {
        paddingVertical: 10,
        paddingHorizontal: 12,
       
        borderTopColor:AppColors.blue,
        borderTopWidth:0.98,
        
    },
    itemText: {
        fontSize: 14,
    },
    inputSearchStyle: {
         height: 20,
        fontSize: 12,
        fontWeight:'500',
        padding:20,
        // backgroundColor:'#d9d9d9',
        shadowColor: "#000000",
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation:0,
        shadowOffset: {
          height: 0,
         width: 0
        }
        
    },
    selectedTextStyle: {
        fontSize: 14,
        paddingLeft: 10,
        color: AppColors.black,
    },
    // dropdownStyle: {
    //     backgroundColor: AppColors.white,
    //     borderColor: AppColors.red,
    //     borderRadius: 20,
    //     borderWidth: 1,
        
    // },
    // separator: {
    //     height: 1,
    //     backgroundColor: AppColors.red,
    //     marginHorizontal: 12,
    // },
    
    
});
