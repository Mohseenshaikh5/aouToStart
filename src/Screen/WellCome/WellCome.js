// import { StyleSheet, Text, View,Image} from 'react-native'
// import React from 'react'
// import AppImage from '../../Constant/AppImage'
// import { VELOCITY_EPS } from 'react-native-reanimated/lib/typescript/animation/decay/utils'
// import AppColors from '../../Constant/AppColors'

// const WellCome = () => {
//   return (
//     <View style={styles.container}>
//       <View style={{height:'70%'}}>
//       <Image
//         source={AppImage.autostradlogo}
//         style={styles.image}
//         resizeMode="contain"
//       />
//     </View>
//     <View style={styles.blueBackground}> 
//       <View>
//         <View>
//           <Text>WellCome to autostrad</Text>
//           <Text>your Getway to a seamless car rental</Text>
//         </View>
//       </View>
//     </View>
//    </View>
//   )
// }

// export default WellCome

// const styles = StyleSheet.create({
//   container: {
//     flex: 1
//   },
//   image:{
//     width: "80%",  
//     height: 200,
//   },
//   blueBackground:{
//     backgroundColor: AppColors.blue,
//   }
    
// })
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppColors from '../../Constant/AppColors'
import AppImage from '../../Constant/AppImage'

const WellCome = ({navigation}) => {
  return (
    <View style={{flex:1}}>
<View style={{backgroundColor:AppColors.white,width:'100%',height:'65%',justifyContent:'center',alignItems:'center'}}>
  <Image
  source={AppImage.autostradlogo}
   style={{width:'80%',resizeMode:'center'}}
 
  />
  </View> 
  <View style={{backgroundColor:AppColors.shineblue,width:'100%',height:'35%',justifyContent:'center'}}>
  <View style={{width:'100%',height:'70%',paddingHorizontal:10,margin:10}}>
    <Text style={{color:AppColors.white,fontSize:20,fontSize:24,fontWeight:600}}>Welcome to autostrad</Text>
    <Text style={{color:AppColors.white,fontSize:14,fontWeight:500,marginTop:8}}>your gateway to a seamless car rental experience!</Text>
    <View 
    // style={{backgroundColor:'red',height:40,marginTop:30}}>
    style={{flexDirection: 'row',
    alignItems: 'center',
    position:'absolute',
    bottom:10,
    marginLeft:13}}>
    {/* <View style={{height:10,width:'10%',backgroundColor:AppColors.white,borderRadius:5}}> */}
    <View style={{flexDirection:'row',width:'50%'}}>
      <View style={{height:10,width:36,borderRadius:5,backgroundColor:AppColors.faintblue,marginHorizontal: 5,}}></View>
      <View style={{height:10,width:10,borderRadius:5,backgroundColor:AppColors.white,hitemarginHorizontal: 5,}}></View>
      <View style={{height:10,width:10,borderRadius:5,backgroundColor:AppColors.white,marginHorizontal: 5,}}></View>
    </View>
    <TouchableOpacity style={{ width:'50%'}}onPress={() => navigation.navigate('RentACar')}>
      <View style={{justifyContent: 'center',alignItems:'center',height: 30,paddingHorizontal: 20, borderRadius:20,width:'50%',backgroundColor:AppColors.faintblue,width:162}}>
      <Text style={{color: AppColors.white,fontSize:14,fontWeight:600}}>Continue</Text>
      </View>
    </TouchableOpacity> 
     

  </View>
    </View>
  </View> 
  </View>   
    // </View> 
  )
}

export default WellCome

const styles = StyleSheet.create({})
{/* <Image
      style={{width:'100%',height:'100%',resizeMode:'contain'}}
      source={{uri:""+imageData?.path}}
      /> */}
//       //residentUAE
//       // import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// // import React from 'react'
// // import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// // import AppImage from '../../../Constant/AppImage'
// // import AppColors from '../../../Constant/AppColors'
// // import BottomTab from '../../../Components/BottomTab'

// // const Resident = () => {
// //   return (
// //     <View style={{flex:1,backgroundColor:'red'}}>
// //       <CustomeHeaderBack backgroundColor={AppColors.white} title={''}
// //   titleColor={AppColors.white} titlestyle={{fontWeight:600,fontSize:16}}
// //   rightBtn={
// //     <TouchableOpacity
// //   // style={{backgroundColor:'burlywood'}}
// //     onPress={()=>{
// //       navigation.goBack()
// //     }}
// //     >
// //     <Image
// //     source={AppImage.Language}
// //     style={{height:15,width:17,marginRight:10,tintColor:AppColors.Blue}}
// //     />
     
// //     </TouchableOpacity>
// //   }
// //   />
  
// //     </View>
// //   )
// // }

// // export default Resident

// // const styles = StyleSheet.create({})
// import { StyleSheet, Text, View,TouchableOpacity, Image, FlatList } from 'react-native'
// import React, { useState } from 'react'
// import AppColors from '../../../Constant/AppColors'
// import AppImage from '../../../Constant/AppImage'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import BottomTab from '../../../Components/BottomTab'
  
//     const Resident= ({navigation}) => {
//         const ResidentUAE=[
//             {
//                 title:'Home country Driving License',
//                 id:1,
//                 nav:''
//             },
//             {
//                 title:'UAE Driving License',
//                 id:2,
//                 nav:''
//             },
//             {
//                 title:'Emirates ID',
//                 id:3,
//                 nav:''
//             }
//         ]

//         const GCCNational=[
//             {
//                 title:'GCCNationalHome country Driving License',
//                 id:1,
//                 nav:''
//             },
//             {
//                 title:'GCCNationalUAE Driving License',
//                 id:2,
//                 nav:''
//             },
//             {
//                 title:'GCCNationalEmirates ID',
//                 id:3,
//                 nav:''
//             }
//         ]
//         const OtherNational=[
//             {
//                 title:'Home Country Driving License',
//                 id:1,
//                 nav:''
//             }, 
//             {
//                 title:'Passport',
//                 id:2,
//                 nav:''
//             },
//             {
//                 title:'Entry Stamp',
//                 id:3,
//                 nav:''
//             },
//             {
//                 title:'International Driving permit',
//                 id:1,
//                 nav:''
//             },
//             {
//                 title:'Translation of DL',
//                 id:2,
//                 nav:''

//             },
//             {
//                 title:'Tourist Visa',
//                 id:3,
//                 nav:''

//             },

//         ] 
//        const [isActiveTab,setIsActiveTab]=useState(1)
//       return (
//         <View style={{flex:1,alignItems:'center'}}>
//          <CustomeHeaderBack backgroundColor={AppColors.white} title={''}
//   titleColor={AppColors.white} titlestyle={{fontWeight:600,fontSize:16}}
//   rightBtn={
//     <TouchableOpacity
//   // style={{backgroundColor:'burlywood'}}
//   //for some time comment 
//     // onPress={()=>{
//     //   navigation.goBack()
//     // }}
//     >
//     <Image
//     source={AppImage.Language}
//     style={{height:15,width:17,marginRight:10,tintColor:AppColors.Blue}}
//     />
     
//     </TouchableOpacity>
//   }
//   />

//    <View style={{height:35,width:347,backgroundColor:AppColors.Blue,flexDirection:'row',padding:10,borderRadius:20,alignItems:'center',justifyContent:'space-between',top:5}}>  
//    <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:105,backgroundColor:isActiveTab==1?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//     <Text style={[styles.text,{color:isActiveTab==1?'black':'white'}]}>Resident UAE</Text>
//     </TouchableOpacity>
//     <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:105,backgroundColor:isActiveTab==2?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//     <Text style={[styles.text,{color:isActiveTab==2?'black':'white'}]}>GCC National</Text>
//     </TouchableOpacity>
//     <TouchableOpacity onPress={()=>setIsActiveTab(3)} style={{width:105,backgroundColor:isActiveTab==3?'white':AppColors.Blue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
//     <Text style={[styles.text,{color:isActiveTab==3?'black':'white'}]}>Other National</Text> 
//     </TouchableOpacity>
//     </View>
   
//     <FlatList
//     //  data={isActiveTab==1?ResidentUAE:GCCNational}
//     data={isActiveTab == 1 ? ResidentUAE : isActiveTab == 2 ? GCCNational: isActiveTab == 3?  OtherNational:[]}
//     extraData={isActiveTab}
//     renderItem={({item})=>{
//         return(
//             <View>
//             <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',marginTop:25,marginBottom:15}} >
//             <View style={styles.textWrapper}>
//                   <Text style={styles.text}>{item?.title}</Text>
//                 </View>
//                 <View style={styles.caretstyle}>
//                 <Image
//                   source={AppImage.caret}
//                   style={styles.caretImage}
//                   resizeMode="contain"
//                 />
//                 </View>
//               </View>
//               <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30,     marginLeft:55}}>
            
//             </View>
//               </View>
//         )
//     }}
    
//     />
//     {/* <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',marginTop:25,marginBottom:15}} >
//           <View style={styles.textWrapper}>
//                 <Text style={styles.text}>Home country Driving License</Text>
//               </View>
//               <View style={styles.caretstyle}>
//               <Image
//                 source={AppImage.caret}
//                 style={styles.caretImage}
//                 resizeMode="contain"
//               />
//               </View>
//             </View>
//             <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30}}>
//             </View>
//             <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',margin:15}} >
//             <View style={styles.textWrapper}>
//                 <Text style={styles.text}>UAE Driving License</Text>
//               </View>
//               <View style={styles.caretstyle}>
//               <Image
//                 source={AppImage.caret}
//                 style={styles.caretImage}
//                 resizeMode="contain"
//               />
//               </View>
//             </View>
           
//             <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30}}>
//             </View>
//             <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',margin:13}} >
//             <View style={styles.textWrapper}>
//                 <Text style={styles.text}>Emirates ID</Text>
//               </View>
//               <View style={styles.caretstyle}>
//               <Image
//                 source={AppImage.caret}
//                 style={styles.caretImage}
//                 resizeMode="contain"
//               />
//               </View>
//             </View> */}
//             <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30}}>
            
//             </View>
//             <BottomTab/>
//             </View>
               
//       )
//     }
//     export default Resident 
//     const styles = StyleSheet.create({
//       text:{
       
//         fontWeight:'500',
//         fontSize:14,
//         color:AppColors.Tab
//       },
//       textWrapper: {

       
//      flexDirection: 'row',
//      marginLeft:35
    
        
//       },
     
//       caretImage:{
//         width:6,
//         height:10,
//         top:7,
    
//       },
     
//       textclass:{
//         marginLeft:35
//       },
//       caretstyle:{
//         marginRight:30
//       }
      
//     })
 

      //UAEDrivinglicense
//       import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React from 'react'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import AppImage from '../../../Constant/AppImage'
// import AppColors from '../../../Constant/AppColors'
// import BottomTab from '../../../Components/BottomTab'

// const UAEDrivingLicense = () => {
//   return (
//     <View style={styles.Containers}>
//     <CustomeHeaderBack backgroundColor={AppColors.white} title={''}
//   titleColor={AppColors.white} titlestyle={{fontWeight:600,fontSize:16}}
//   rightBtn={
//     <TouchableOpacity
//   // style={{backgroundColor:'burlywood'}}
//     // onPress={()=>{
//     //   navigation.goBack()
//     // }}
//     >
//     <Image
//     source={AppImage.Language}
//     style={{height:15,width:17,marginRight:10,tintColor:AppColors.Blue}}
//     />
     
//     </TouchableOpacity>
//   }
//   />
//    <View style={styles.BlueBox}>
//    <View style={styles.heading}>
//      <Text style={styles.headingText}>UAE Driving License</Text>
//        </View>
//        <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
//             <View style={{ }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Front</Text>
//             </View>
//             <View style={{ width: 317, backgroundColor: AppColors.white, borderRadius: 20,height: 30,
//              padding: 6,
//              backgroundColor: AppColors.faintblue,
//              borderRadius: 20,marginTop:5,alignItems:'center'}}>
//               <Text style={{fontWeight:600,fontSize:12,color:AppColors.Loginblack}}>Scan Now</Text>
//               </View>
//               </View>
//               <View style={{ marginTop: 10, marginLeft: 10, justifyContent: 'center', marginEnd: 10 }}>
//             <View style={{ }}>
//               <Text style={{ color: AppColors.white, fontWeight: '500', fontSize: 10 }}>Back</Text>
//             </View>
//             <View style={{ width: 317, backgroundColor: AppColors.white, borderRadius: 20,height: 30,
//              padding: 6,
//              backgroundColor: AppColors.faintblue,
//              borderRadius: 20,marginTop:5,alignItems:'center'}}>
//               <Text style={{fontWeight:600,fontSize:12,color:AppColors.Loginblack}}>Scan Now</Text>
//               </View>
//               </View>
//   </View>
//     </View>
//   )
// }

// export default UAEDrivingLicense

// const styles = StyleSheet.create({
//     Containers:{
//         flex:1,
//         // backgroundColor:'pink',
      
//         alignItems: 'center'
      
//     },
//    BlueBox: {
//         width: 347,
//         height:205,
//         marginTop:10,
//         backgroundColor:AppColors.Blue,
//         borderRadius:14
//       },
//       headingText: {
//         fontSize: 14,
//         fontWeight: '500',
//         color: AppColors.white,
//       },
//       heading: {
//         marginTop: 30,
//         alignItems:'center'
//       },
// })
