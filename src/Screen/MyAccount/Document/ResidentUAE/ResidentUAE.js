// import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React from 'react'
// import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
// import AppImage from '../../../Constant/AppImage'
// import AppColors from '../../../Constant/AppColors'
// import BottomTab from '../../../Components/BottomTab'

// const Resident = () => {
//   return (
//     <View style={{flex:1,backgroundColor:'red'}}>
//       <CustomeHeaderBack backgroundColor={AppColors.white} title={''}
//   titleColor={AppColors.white} titlestyle={{fontWeight:600,fontSize:16}}
//   rightBtn={
//     <TouchableOpacity
//   // style={{backgroundColor:'burlywood'}}
//     onPress={()=>{
//       navigation.goBack()
//     }}
//     >
//     <Image
//     source={AppImage.Language}
//     style={{height:15,width:17,marginRight:10,tintColor:AppColors.Blue}}
//     />
     
//     </TouchableOpacity>
//   }
//   />
  
//     </View>
//   )
// }

// export default Resident

// const styles = StyleSheet.create({})
import { StyleSheet, Text, View,TouchableOpacity, Image, FlatList } from 'react-native'
import React, { useState } from 'react'

import AppImage from '../../../../Constant/AppImage'
import CustomeHeaderBack from '../../../../Components/CustomeHeaderBack'
import BottomTab from '../../../../Components/BottomTab'
import AppColors from '../../../../Constant/AppColors'
  
    const ResidentUAE= ({navigation}) => {
        const ResidentUAE=[
            {
                title:'Home Country Driving License',
                id:1,
                nav:'HomeCountryDrivingLicense'
            },
            {
                title:'UAE Driving License',
                id:2,
                nav:'UAEDrivingLicense'
            },
            {
                title:'Emirates ID',
                id:3,
                nav:'EmiratesID'
            }
        ]

        const GCCNational=[
            {
                title:'GCCNationalHome country Driving License',
                id:1,
                nav:'GCCDrivingLicense'
            },
            {
                title:'GCCNationalUAE Driving License',
                id:2,
                nav:'GCCDrivingLicense'
            },
            {
                title:'GCCNationalEmirates ID',
                id:3,
                nav:'Gccid'
            }
        ]
        const OtherNational=[
            {
                title:'Home Country Driving License',
                id:1,
                nav:'HomeCountryDrivingLicense'
            }, 
            {
                title:'Passport',
                id:2,
                nav:'Passport'
            },
            {
                title:'Entry Stamp',
                id:3,
                nav:'EntryStamp'
            },
            {
                title:'International Driving permit',
                id:1,
                nav:'InternationalDrivingPermit'
            },
            {
                title:'Translation Of DL',
                id:2,
                nav:'TranslationOfDL'

            },
            {
                title:'Tourist Visa',
                id:3,
                nav:'TouristVisa'

            },

        ] 
       const [isActiveTab,setIsActiveTab]=useState(1)
      return (
        <View style={{flex:1,alignItems:'center',backgroundColor:AppColors.offwhite}}>
         <CustomeHeaderBack backgroundColor={AppColors.white} title={''}
  titleColor={AppColors.white} titlestyle={{fontWeight:600,fontSize:16}}
  rightBtn={
    <TouchableOpacity
  // style={{backgroundColor:'burlywood'}}
  //for some time comment 
    // onPress={()=>{
    //   navigation.goBack()
    // }}
    >
    <Image
    source={AppImage.Language}
    style={{height:15,width:17,marginRight:10,tintColor:AppColors.shineblue}}
    />
     
    </TouchableOpacity>
  }
  />

   <View style={{height:35,width:347,backgroundColor:AppColors.shineblue,flexDirection:'row',padding:10,borderRadius:20,alignItems:'center',justifyContent:'space-between',top:5}}>  
   <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:105,backgroundColor:isActiveTab==1?'white':AppColors.shineblue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={[styles.text,{color:isActiveTab==1?'black':'white'}]}>Resident UAE</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:105,backgroundColor:isActiveTab==2?'white':AppColors.shineblue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={[styles.text,{color:isActiveTab==2?'black':'white'}]}>GCC National</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(3)} style={{width:105,backgroundColor:isActiveTab==3?'white':AppColors.shineblue,height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={[styles.text,{color:isActiveTab==3?'black':'white'}]}>Other National</Text> 
    </TouchableOpacity>
    </View>
   
    <FlatList
    //  data={isActiveTab==1?ResidentUAE:GCCNational}
    style={{marginTop:10}}
    data={isActiveTab == 1 ? ResidentUAE : isActiveTab == 2 ? GCCNational: isActiveTab == 3?  OtherNational:[]}
    extraData={isActiveTab}
    renderItem={({item})=>{
        return(
          <TouchableOpacity
          onPress={() => {
              if (item.nav) {
                  navigation.navigate(item.nav);
              }
          }}
      >
            <View> 

            
            <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',marginVertical:15}} >
            <View style={styles.textWrapper}>
                  <Text style={styles.text}>{item?.title}</Text>
                </View>
                <View style={styles.caretstyle}>
                <Image
                  source={AppImage.caret}
                  style={styles.caretImage}
                  resizeMode="contain"
                />
                </View>
              </View>
              <View style={{height:0.48,width:'70%',backgroundColor:AppColors.Line,alignSelf:'center'}}>
            
            </View>
              </View>
              </TouchableOpacity>
        )
    }}
    
    />
    {/* <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',marginTop:25,marginBottom:15}} >
          <View style={styles.textWrapper}>
                <Text style={styles.text}>Home country Driving License</Text>
              </View>
              <View style={styles.caretstyle}>
              <Image
                source={AppImage.caret}
                style={styles.caretImage}
                resizeMode="contain"
              />
              </View>
            </View>
            <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30}}>
            </View>
            <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',margin:15}} >
            <View style={styles.textWrapper}>
                <Text style={styles.text}>UAE Driving License</Text>
              </View>
              <View style={styles.caretstyle}>
              <Image
                source={AppImage.caret}
                style={styles.caretImage}
                resizeMode="contain"
              />
              </View>
            </View>
           
            <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30}}>
            </View>
            <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',margin:13}} >
            <View style={styles.textWrapper}>
                <Text style={styles.text}>Emirates ID</Text>
              </View>
              <View style={styles.caretstyle}>
              <Image
                source={AppImage.caret}
                style={styles.caretImage}
                resizeMode="contain"
              />
              </View>
            </View> */}
            <View style={{height:0.48,width:244,backgroundColor:AppColors.line,marginRight:30}}>
            
            </View>
            <BottomTab/>
            </View>
               
      )
    }
    export default ResidentUAE 
    const styles = StyleSheet.create({
      text:{
       
        fontWeight:'500',
        fontSize:14,
        color:AppColors.Tab
      },
      textWrapper: {

       
     flexDirection: 'row',
     marginLeft:35
    
        
      },
     
      caretImage:{
        width:6,
        height:10,
        top:7,
    
      },
     
      textclass:{
        marginLeft:35
      },
      caretstyle:{
        marginRight:30
      }
      
    })