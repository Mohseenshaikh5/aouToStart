// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const LeasingData = () => {
//   return (
//     <View>
//      <View>
//         <Text>{}</Text>
//      </View>
//     </View>
//   )
// }

// export default LeasingData

// const styles = StyleSheet.create({})
import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import { CorporateLeasingFleetManagementData } from '../../../Components/Data';
import AppColors from '../../../Constant/AppColors';


const LeasingData = ({item}) => {
  console.log("CorporateLeasingFleetManagementData",CorporateLeasingFleetManagementData)

  return(
    <View style={[styles.itemContainer,{}]}>
    {/* Render the title */}
    <View style={{marginLeft:15,marginTop:5,marginBottom:5}}>
    <Text style={styles.titleText}>{item.title}</Text>
   </View>
    {/* Render the description */}
    {item?.discription1&&<View  style={{margin:15,marginTop:5,marginBottom:5}}>
    <Text style={styles.descriptionText}>{item.discription1}</Text>
  </View> }
   
    <FlatList
      data={item.list}
      renderItem={({ item: listItem }) => (
        <View style={{marginLeft:30,flexDirection:'row'}}>
          <View style={{marginTop:5,marginRight:5}}>
       <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100}}></View>
       </View>
       <Text style={[styles.listItemText,{flex:1}]}>{`${listItem}`}</Text>
        </View>
      )}
      keyExtractor={(listItem, index) => index.toString()} // Use index as key for the list
    />

    {/* Render the second description */}
    {item?.discription2&&<View style={{marginLeft:15,marginTop:5}}>
    <Text style={styles.descriptionText}>{item.discription2}</Text>
</View>}
{item?.discription3&&<View  style={{marginLeft:15,marginTop:5}}>
<Text style={styles.descriptionText}>{item.discription3}</Text>

</View>}
  </View>
  )
//   return (
//     <View style={{width:'95%',alignSelf:'center',marginTop:10}}>
//       <FlatList
//         data={CorporateLeasingFleetManagementData}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <View style={[styles.itemContainer,{}]}>
//             {/* Render the title */}
//             <View style={{marginLeft:20}}>
//             <Text style={styles.titleText}>{item.title}</Text>
//            </View>
//             {/* Render the description */}
//              <View  style={{marginLeft:20,marginTop:5,marginBottom:5}}>
//             <Text style={styles.descriptionText}>{item.discription1}</Text>
//           </View> 
           
//             <FlatList
//               data={item.list}
//               renderItem={({ item: listItem }) => (
//                 <View style={{marginLeft:30}}>
//                 <Text style={styles.listItemText}>{`\u2022 ${listItem}`}</Text>
//                 </View>
//               )}
//               keyExtractor={(listItem, index) => index.toString()} // Use index as key for the list
//             />

//             {/* Render the second description */}
//             <View style={{marginLeft:20,marginTop:5}}>
//             <Text style={styles.descriptionText}>{item.discription2}</Text>
// </View>
// <View  style={{marginLeft:20,marginTop:5}}>
// <Text style={styles.descriptionText}>{item.discription3}</Text>

//   </View>
//           </View>

//         )}
//       />
//     </View>
//   );
};

export default LeasingData;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 16,
    
    // justifyContent:'center',
    // alignItems:'center'
marginTop:20
  },
  itemContainer: {
  
  },
  titleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',

  },
  descriptionText: {
    fontSize: 12,
    color: '#212529',
    fontWeight:'500'
    
  },
  listItemText: {
    fontSize: 12,
    color: '#212529',
    fontWeight:'500'
   
  },
});
