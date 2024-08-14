// import React, { useRef } from 'react';
// import { View, FlatList, Dimensions, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
// import WellCome from '../WellCome/WellCome';
// import RentACar from '../RentACar/RentACar';
// import Ready from '../Ready/Ready';
// import AppColors from '../../Constant/AppColors';

// const { width } = Dimensions.get('window');

// const data = [
//   { id: '1', comp:<WellCome/> },
//   { id: '2', comp:<RentACar/> },
//   { id: '3', comp:<Ready/> },
//   // Add more images as needed
// ];

// const SliderInfo = () => {
//   const flatListRef = useRef(null);
//   const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

//   const handleScrollToIndex = (index) => {
//     flatListRef.current.scrollToIndex({ animated: true, index });
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         ref={flatListRef}
//         data={data}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item, index }) => (
//           <View style={styles.itemContainer}>
//             {item?.comp}
//             <View style={{flexDirection:'row',width:'50%'}}>
//                 <FlatList
//                 data={[0,1,2]}
           
//                 renderItem={({index})=>{
//                     return(
//                         <View style={{flexDirection:'row',backgroundColor:'yellow'}}>

//                       {  item?.id==index+1?
//                         <View style={{height:10,width:36,borderRadius:5,backgroundColor:AppColors.lightblue,marginHorizontal: 5,}}></View>
//                         :
//                         <View style={{height:10,width:10,borderRadius:5,backgroundColor:AppColors.white,hitemarginHorizontal:5,}}></View>
//                       }
//                       </View>
//                     )
//                 }}
//                 />
//     </View>
//           </View>
//         )}
//         onViewableItemsChanged={({ viewableItems }) => {
//           if (viewableItems.length > 0) {
//             const index = viewableItems[0].index;
//             handleScrollToIndex(index);
//           }
//         }}
//         viewabilityConfig={viewabilityConfig}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   itemContainer: {
//     width: width,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor:'red'
//   },
//   image: {
//     width: width * 0.8,
//     height: width * 0.8,
//     resizeMode: 'cover',
//   },
// });

// export default SliderInfo;
