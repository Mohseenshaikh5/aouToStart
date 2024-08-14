import { StyleSheet, Text, View, Image, TouchableOpacity,TextInput, ImageBackground} from 'react-native'
import React, { useState } from 'react'
import AppColors from '../../../Constant/AppColors'
import AppImage from '../../../Constant/AppImage'
import Daily from './Daily'
import Monthly from './Monthly'


const DailyMonthly = () => {
  const [isActive,setIsActive]=useState(1)
const [isActiveTab,setIsActiveTab]=useState(1)
// const One=()=>{
//   return(
//     <View style={{  
//       height:'100%',backgroundColor:AppColors.blue,borderRadius:10,borderTopLeftRadius:isActive==1?0:10,borderTopRightRadius:isActive==2?0:10,marginTop:-20}}>
   
//       <View style={{width:'60%',backgroundColor:AppColors.faintblue,height:30,borderRadius:20,flexDirection:'row',marginTop:30,display:'flex',alignSelf:'center'}}>
// <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'50%',backgroundColor:isActiveTab==1?'white':AppColors.faintblue,height:30,borderRadius:20
// ,justifyContent:'center'
//   ,alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?AppColors.black:'white',fontWeight:500,fontSize:12}}>Self Pickup</Text>


// </TouchableOpacity>
// <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'60%',backgroundColor:isActiveTab==1?AppColors.faintblue:'white',height:30,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?'black':AppColors.white,fontWeight:600,fontSize:12}}>Deliver to me</Text>
// </TouchableOpacity>
// </View>
//    <View>
//         <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{margin:5}}>
//             <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{margin:5}}>
//             <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{margin:5}}>
//             <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         </View>
//         <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{margin:5}}>
//             <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
        
//         <View style={{flexDirection:'row',marginTop:20,alignItems:'center'}}> 
//           <View style={{marginLeft:15,}}>
//            <Text style={{color:AppColors.white,fontWeight:700,fontSize:10}}>Diffrent Drop-off Location?</Text> 
//            </View>
//         <View style={{width:'50%',backgroundColor:AppColors.faintblue,height:20,borderRadius:20,flexDirection:'row',display:'flex',alignSelf:'center',marginLeft:40}}>
//         <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'50%',backgroundColor:isActiveTab==1?'white':AppColors.faintblue,height:20,borderRadius:20
//         ,justifyContent:'center'
//   ,alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?AppColors.black:'black',fontWeight:500,fontSize:12}}>Yes</Text>
// </TouchableOpacity>
// <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'50%',backgroundColor:isActiveTab==1?AppColors.faintblue:'white',height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?'black':AppColors.black,fontWeight:600,fontSize:12}}>No</Text>
// </TouchableOpacity>
// </View>
// </View>

// <View style={{flexDirection:'row',alignItems:'center',marginTop:20}}> 
//           <View style={{marginLeft:15,width:'15%'}}>
//            <Text style={{color:AppColors.white,fontWeight:700,fontSize:10}}>Age</Text> 
//            </View>
//            <View style={{width:'75%',backgroundColor:AppColors.faintblue,height:20,borderRadius:20,flexDirection:'row',marginLeft:10}}>
//         <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'33.33%',backgroundColor:isActiveTab==1?'white':AppColors.faintblue,height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//         <Text style={{color:isActiveTab==1?'black':'white'}}>one</Text>


// </TouchableOpacity>
// <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'33.33%',backgroundColor:isActiveTab==2?'white':AppColors.faintblue,height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==2?'black':'white'}}>two</Text>

// </TouchableOpacity>
// <TouchableOpacity onPress={()=>setIsActiveTab(3)} style={{width:'33.33%',backgroundColor:isActiveTab==3?'white':AppColors.faintblue,height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==3?'black':'white'}}>three</Text>
// </TouchableOpacity>
//         </View>
//           </View> 
//           <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{margin:5}}>
//             <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <TouchableOpacity style={{ width:'50%',alignSelf:'center'}}>
//       <View style={{justifyContent: 'center',alignItems:'center',height: 30, borderRadius:20,width:'50%',backgroundColor:AppColors.lightblue,width:162,marginTop:10}}>
//       <Text style={{color: AppColors.white,fontSize:14,fontWeight:600}}>Find my car</Text>
//       </View>
//     </TouchableOpacity>
          
// </View>       
//   )
// }
  return (
    <View style={[styles.container]}>
       
<View style={{backgroundColor:AppColors.white,
  width:'100%',

  alignItems:'center'
  }}>
  {/* <Image
  source={AppImage.autostradlogo}
  style={{width:'50%',resizeMode:'center'}}
  /> */}
  <View>
    <View style={{bottom:40}}>
  <Text style={styles.headerText}>Book your dream car now!</Text>
  </View>  
    <View style={{display:'flex'}}>
<View style={{width:'100%'}}>
<View style={{width:'100%',backgroundColor:AppColors.blue,borderRadius:20,height:'100%'}}>

     <TouchableOpacity style={{height:60,backgroundColor:AppColors.faintblue,borderRadius:20,flexDirection:'row'}}>
        {isActive==1?
         <View style={{width:'100%',position:'absolute',height:42,alignItems:'flex-start'}}>
         <View style={{height:42,width:'65%'}}>
       <ImageBackground
       source={AppImage?.leftcorner}
       style={{height:'100%',width:'100%'}}
       resizeMode='stretch'
       /> 
       </View>
       </View>:
       <View style={{width:'100%',position:'absolute',height:42,alignItems:'flex-end'}}>
       <View style={{height:42,width:'65%'}}>
     <ImageBackground
     source={AppImage?.rightcorner}
     style={{height:'100%',width:'100%'}}
     resizeMode='stretch'
     /> 
     </View>
     </View> 
      }
             
        <TouchableOpacity onPress={()=>{setIsActive(1)}} style={{height:'100%',width:'50%',alignItems:'center',marginTop:10}}>
        <Text style={{color:isActive==1?'white':'black'}}>Daily</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>{setIsActive(2)}}  style={{height:'100%',width:'50%',borderColor:'grey',alignItems:'center',marginTop:10}}>
        <Text style={{color:isActive==2?'white':'black'}}>Monthly</Text>
        </TouchableOpacity>
      </TouchableOpacity>
{isActive==1?<Daily setIsActiveTab={setIsActiveTab} isActiveTab={isActiveTab} isActive={isActive}/>:
<Monthly setIsActiveTab={setIsActiveTab} isActiveTab={isActiveTab} isActive={isActive}/>}
</View>

</View>
</View>
 </View>
 </View> 
  </View>
        
    
  )
}

export default DailyMonthly

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin:5
  },
  headerText: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.blue,
    textAlign: 'center',
    marginTop: 10,
    fontStyle:'italic'
   
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 40, 
  },
  DailyButton: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.blue,
    
  borderTopEndRadius:20
  },
  MonthlyButton: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
     backgroundColor: AppColors.green,
  },
  buttonText: {
    fontSize: 16,
    color: AppColors.white,
  },
  // input: {
  //   height: 35,
  //   padding:10
  // },
 
});
//2 import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native';
// import React, { useState } from 'react';
// import AppColors from '../../../Constant/AppColors';
// import AppImage from '../../../Constant/AppImage';

// const DailyMonthly = () => {
//   const [isActive, setIsActive] = useState(1);
//   const [isActiveTab, setIsActiveTab] = useState(1);

//   const One = () => (
//     <View style={{ height: '100%' }}>
//       <View
//         style={{
//           width: '60%',
//           backgroundColor: AppColors.faintblue,
//           height: 30,
//           borderRadius: 20,
//           flexDirection: 'row',
//           marginTop: 30,
//           alignSelf: 'center',
//         }}
//       >
//         <TouchableOpacity
//           onPress={() => setIsActiveTab(1)}
//           style={{
//             width: '50%',
//             backgroundColor: isActiveTab == 1 ? 'white' : AppColors.faintblue,
//             height: 30,
//             borderRadius: 20,
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}
//         >
//           <Text
//             style={{
//               color: isActiveTab == 1 ? AppColors.black : 'white',
//               fontWeight: '500',
//               fontSize: 12,
//             }}
//           >
//             Self Pickup
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           onPress={() => setIsActiveTab(2)}
//           style={{
//             width: '50%',
//             backgroundColor: isActiveTab == 2 ? 'white' : AppColors.faintblue,
//             height: 30,
//             borderRadius: 20,
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}
//         >
//           <Text
//             style={{
//               color: isActiveTab == 2 ? AppColors.black : 'white',
//               fontWeight: '600',
//               fontSize: 12,
//             }}
//           >
//             Deliver to me
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <View style={{ marginTop: 10, marginHorizontal: 10 }}>
//         <View style={{ margin: 5 }}>
//           <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Delivery Location</Text>
//         </View>
//         <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter your text here"
//             placeholderTextColor={AppColors.gray}
//           />
//         </View>
//       </View>

//       <View style={{ marginTop: 10, marginHorizontal: 10 }}>
//         <View style={{ margin: 5 }}>
//           <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Delivery Date</Text>
//         </View>
//         <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter delivery date"
//             placeholderTextColor={AppColors.gray}
//           />
//         </View>
//       </View>

//       <View style={{ marginTop: 10, marginHorizontal: 10 }}>
//         <View style={{ margin: 5 }}>
//           <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Pickup Location</Text>
//         </View>
//         <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter pickup location"
//             placeholderTextColor={AppColors.gray}
//           />
//         </View>
//       </View>

//       <View style={{ marginTop: 10, marginHorizontal: 10 }}>
//         <View style={{ margin: 5 }}>
//           <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Pickup Date</Text>
//         </View>
//         <View style={{ width: '100%', backgroundColor: AppColors.white, borderRadius: 20 }}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter pickup date"
//             placeholderTextColor={AppColors.gray}
//           />
//         </View>
//       </View>

//       <View style={{ flexDirection: 'row', margin: 10, alignItems: 'center' }}>
//         <View style={{ marginLeft: 10 }}>
//           <Text style={{ color: AppColors.white, fontWeight: '700', fontSize: 10 }}>Different Drop-off Location?</Text>
//         </View>
//         <View
//           style={{
//             width: '50%',
//             backgroundColor: AppColors.faintblue,
//             height: 20,
//             borderRadius: 20,
//             flexDirection: 'row',
//             alignSelf: 'center',
//             marginLeft: 45,
//           }}
//         >
//           <TouchableOpacity
//             onPress={() => setIsActiveTab(1)}
//             style={{
//               width: '50%',
//               backgroundColor: isActiveTab == 1 ? 'white' : AppColors.faintblue,
//               height: 20,
//               borderRadius: 20,
//               justifyContent: 'center',
//               alignItems: 'center',
//             }}
//           >
//             <Text
//               style={{
//                 color: isActiveTab == 1 ? AppColors.black : 'black',
//                 fontWeight: '500',
//                 fontSize: 12,
//               }}
//             >
//               Yes
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => setIsActiveTab(2)}
//             style={{
//               width: '50%',
//               backgroundColor: isActiveTab == 2 ? 'white' : AppColors.faintblue,
//               height: 20,
//               borderRadius: 20,
//               justifyContent: 'center',
//               alignItems: 'center',
//             }}
//           >
//             <Text
//               style={{
//                 color: isActiveTab == 2 ? 'black' : AppColors.black,
//                 fontWeight: '600',
//                 fontSize: 12,
//               }}
//             >
//               No
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={{ backgroundColor: AppColors.white, width: '100%', alignItems: 'center' }}>
//         <Image source={AppImage.autostradlogo} style={{ width: '80%', resizeMode: 'center' }} />
//         <Text style={styles.headerText}>Book your dream car now!</Text>
//         <View style={{ width: '100%' }}>
//           <View style={{ width: '100%', backgroundColor: AppColors.blue, borderRadius: 20, marginTop: 10 }}>
//             <View
//               style={{
//                 width: '100%',
//                 backgroundColor: isActive == 1 ? AppColors.faintblue : AppColors.blue,
//                 height: 60,
//                 borderRadius: 20,
//                 flexDirection: 'row',
//               }}
//             >
//               <View
//                 style={{
//                   position: 'absolute',
//                   width: '100%',
//                   backgroundColor: isActive == 1 ? AppColors.blue : AppColors.faintblue,
//                   height: 20,
//                   bottom: 0,
//                 }}
//               />
//               <TouchableOpacity
//                 onPress={() => setIsActive(1)}
//                 style={{
//                   width: '50%',
//                   backgroundColor: isActive == 1 ? AppColors.blue : AppColors.faintblue,
//                   height: 60,
//                   borderRadius: 20,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Text style={{ color: 'white' }}>Daily</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 onPress={() => setIsActive(2)}
//                 style={{
//                   width: '50%',
//                   backgroundColor: isActive == 2 ? AppColors.blue : AppColors.faintblue,
//                   height: 60,
//                   borderRadius: 20,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Text style={{ color: AppColors.white }}>Monthly</Text>
//               </TouchableOpacity>
//             </View>
//             {isActive == 1 && <One />}
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default DailyMonthly;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     margin: 5,
//   },
//   headerText: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: AppColors.blue,
//     textAlign: 'center',
//     marginTop: 10,
//     fontStyle: 'italic',
//   },
//   input: {
//     height: 35,
//     padding: 10,
//   },
// });
