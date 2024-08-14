// import { StyleSheet, Text, View, Image, TouchableOpacity,TextInput } from 'react-native'
// import React, { useState } from 'react'
// import AppColors from '../../../Constant/AppColors'
// import AppImage from '../../../Constant/AppImage'


// const Daily = () => {
//   const [isActive,setIsActive]=useState(1)
// const [isActiveTab,setIsActiveTab]=useState(1)
// const One=()=>{
//   return(
//     <View style={{
//       // backgroundColor:AppColors.pink,
//       height:'100%'}}>
//     {/* <View style={{flexDirection:'row',justifyContent:'center',marginTop:10,backgroundColor:AppColors.yellow}}>
     
//          <TouchableOpacity style={{}}>
//       <View style={{justifyContent: 'center',alignItems:'center',height: 30,paddingHorizontal: 20, borderRadius:20,width:'50%',backgroundColor:AppColors.lightblue,width:162}}>
//       <Text style={{color: AppColors.white,fontSize:16}}>self Pickup</Text>
//       </View>
//     </TouchableOpacity> 
//     <TouchableOpacity
//       style={{height:30,backgroundColor:AppColors.red,justifyContent: 'center',width:'50%',alignItems:'center'}}>
//         <Text>Deliver to me</Text>
        
//         </TouchableOpacity>  
      
//     </View> */}
//       <View style={{width:'50%',backgroundColor:AppColors.blue,height:30,borderRadius:20,flexDirection:'row',marginTop:100,display:'flex'}}>
// <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'50%',backgroundColor:isActiveTab==1?'white':'grey',height:30,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?'grey':'white'}}>self Pickup</Text>


// </TouchableOpacity>
// <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'50%',backgroundColor:isActiveTab==1?'grey':'white',height:30,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?'white':'grey'}}>Deliver to me</Text>

// </TouchableOpacity>
// </View>
//     <View>
//         </View>
//         <View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20,borderColor:AppColors.lightblue,borderWidth:1}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//        < View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         {/* <View style={{flexDirection:'row'}}> */}
//         <View style={{flexDirection:'row',margin:10}}>
//           <Text style={{width:'50%',backgroundColor:AppColors.lightblue}}>Diffrent Drop-off Location?</Text>
//         {/* </View> */}
//        {/* <View style={{flexDirection:'row'}}> */}
//         <TouchableOpacity style={{height:30,backgroundColor:AppColors.red,justifyContent: 'center',width:'25%',alignItems:'center',borderRadius:19}}>
//         <Text >Yes</Text>
//     </TouchableOpacity> 
//     <TouchableOpacity
//       style={{height:30,backgroundColor:AppColors.green,justifyContent: 'center',width:'25%',alignItems:'center',borderTopEndRadius:19,borderBottomEndRadius:19}}>
//         <Text>No</Text>
//         </TouchableOpacity> 
//         </View>
//         </View>
//   )
// }
//   return (
//     <View style={styles.container}>
// <View style={{backgroundColor:AppColors.white,
//   width:'100%',
//   alignItems:'center'
//   }}>
//   <Image
//   source={AppImage.autostradlogo}
//   style={{width:'80%',resizeMode:'center'}}
//   />
//   <View>
//     <View style={{bottom:20}}>
//   <Text style={styles.headerText}>Book your dream car now!</Text>
//   </View>
//       <View style={{flex:1,backgroundColor:AppColors.pink,width:"100%"
//         ,display:'none'}}>
//       <View style={styles.buttonContainer}>
//         <View style={styles.DailyButton}>
//           <Text style={styles.buttonText}>Daily</Text>
//         </View>
//         <View style={styles.MonthlyButton}>
//           <Text style={styles.buttonText}>Monthly</Text>
//         </View>
//       </View>
//     {/* </View> */}
//     <View style={{
      
//       height:'100%'}}>
//     <View style={{flexDirection:'row',justifyContent:'center',marginTop:10,backgroundColor:AppColors.yellow}}>
//         <TouchableOpacity style={{}}>
//       <View style={{justifyContent: 'center',alignItems:'center',height: 30,paddingHorizontal: 20, borderRadius:20,width:'50%',backgroundColor:AppColors.lightblue,width:162}}>
//       <Text style={{color: AppColors.white,fontSize:16}}>self Pickup</Text>
//       </View>
//     </TouchableOpacity> 
//     <TouchableOpacity
//       style={{height:30,backgroundColor:AppColors.red,justifyContent: 'center',width:'50%',alignItems:'center'}}>
//         <Text>Deliver to me</Text>
        
//         </TouchableOpacity> 
//     </View>
//     <View>
//         </View>
//         <View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20,borderColor:AppColors.lightblue,borderWidth:1}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//        < View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         <View style={{marginTop:30,marginLeft:10,justifyContent:'center',marginEnd:10}}>
//         <View style={{backgroundColor:AppColors.green}}>
//             <Text>Delivey Location</Text> 
//             </View>   
//         <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
//         <TextInput
//          style={styles.input}
//          placeholder='Enter your text here'
//          placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
//          /> 
//         </View>
//         </View>
//         {/* <View style={{flexDirection:'row'}}> */}
//         <View style={{flexDirection:'row',margin:10}}>
//           <Text style={{width:'50%',backgroundColor:AppColors.lightblue}}>Diffrent Drop-off Location?</Text>
//         {/* </View> */}
//        {/* <View style={{flexDirection:'row'}}> */}
//         <TouchableOpacity style={{height:30,backgroundColor:AppColors.red,justifyContent: 'center',width:'25%',alignItems:'center',borderRadius:19}}>
//         <Text >Yes</Text>
//     </TouchableOpacity> 
//     <TouchableOpacity
//       style={{height:30,backgroundColor:AppColors.green,justifyContent: 'center',width:'25%',alignItems:'center',borderTopEndRadius:19,borderBottomEndRadius:19}}>
//         <Text>No</Text>
//         </TouchableOpacity> 
//         </View>
//         </View>
//     </View>



//     <View style={{display:'flex'}}>
// <View style={{width:'100%'}}>
// <View style={{width:'100%',backgroundColor:'blue',borderRadius:20,marginTop:10}}>
// <View style={{width:'100%',backgroundColor:isActive==1?AppColors.grey : AppColors.blue,height:60,borderRadius:20,flexDirection:'row'}}>
// <View style={{position:'absolute',width:'100%',backgroundColor:isActive==1?'blue':'grey',height:20,bottom:0}}></View>

// <View style={{width:'50%',backgroundColor:isActive==1?'blue':'grey',height:60,borderRadius:20,borderBottomRightRadius:0}}>
// <TouchableOpacity onPress={()=>{setIsActive(1)}} style={{height:'100%',width:'100%',justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:'white'}}>one</Text>
// </TouchableOpacity>
// </View>
// <View style={{width:'50%',backgroundColor:isActive==1?'grey':'blue',height:60,borderRadius:20,borderBottomRightRadius:0}}>
// <TouchableOpacity onPress={()=>{setIsActive(2)}} style={{height:'100%',width:'100%',justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:'white'}}>two</Text>
// </TouchableOpacity>
// </View>
// </View>

// {isActive==1?<One/>:null}




// <View style={{width:'50%',backgroundColor:'grey',height:30,borderRadius:20,flexDirection:'row',marginTop:100,display:'none'}}>
// <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'50%',backgroundColor:isActiveTab==1?'white':'grey',height:30,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?'grey':'white'}}>one</Text>


// </TouchableOpacity>
// <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'50%',backgroundColor:isActiveTab==1?'grey':'white',height:30,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
// <Text style={{color:isActiveTab==1?'white':'grey'}}>two</Text>

// </TouchableOpacity>
// </View>
// </View>

// </View>
// </View>
//         </View>
//         </View> 
//         </View>
        
    
//   )
// }

// export default Daily

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     margin:5
//   },
//   headerText: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: AppColors.blue,
//     textAlign: 'center',
//     marginTop: 10,
   
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     height: 40, 
//     // borderColor:AppColors.lightblue,
//     // borderWidth:1
//   },
//   DailyButton: {
//     width: '50%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: AppColors.blue,
    
//   borderTopEndRadius:20
//   },
//   MonthlyButton: {
//     width: '50%',
//     justifyContent: 'center',
//     alignItems: 'center',
//      backgroundColor: AppColors.green,
//     //  borderBottomLeftRadius:18,
//     //borderBottomStartRadius:20
    
//   },
// //   activeButton: {
// //     backgroundColor: AppColors.yellow,
// //   },
//   buttonText: {
//     fontSize: 16,
//     color: AppColors.white,
//   },
//   input: {
//     height: 35,
//     padding:10
   
//   },
  
// });
