

import { StyleSheet, Text, View,TouchableOpacity, Image, FlatList } from 'react-native'
import React, { useState } from 'react'

import AppImage from '../../../../Constant/AppImage'
import CustomeHeaderBack from '../../../../Components/CustomeHeaderBack'
import BottomTab from '../../../../Components/BottomTab'
import AppColors from '../../../../Constant/AppColors'
  
    const ResidentUAE= ({navigation}) => {
        const residentUAEList=[
            {
                title:'Home Country Driving License',
                id:1,
                nav:'HomeCountryDrivingLicense',
                
            },
            {
                title:'UAE Driving License',
                id:2,
                nav:'UAEDrivingLicense',
                
            },
            {
                title:'Emirates ID',
                id:3,
                nav:'EmiratesID',
            }
        ]

        const gccNationalList=[
           
            {
                title:'Passport',
                id:1,
                nav:'Passport'
            },
            {
                title:'Entry Stamp',
                id:2,
                nav:'EntryStamp'
            },
            {
                title:'International Driving permit',
                id:3,
                nav:'InternationalDrivingPermit'
            },
            {
              title:'GCCDrivingLicense',
              id:4,
              nav:'GCCDrivingLicense'
          },
          {
               title:'GCC ID',
              id:5,
              nav:'Gccid'
           }
         
           

        ] 
        const  otherNationalList=[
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
        id:4,
        nav:'InternationalDrivingPermit'
    },
          {
            title:'Translation Of DL',
            id:5,
            nav:'TranslationOfDL'

        },
        {
            title:'Tourist Visa',
            id:6,
            nav:'TouristVisa'

        },
      

        ]
       const [isActiveTab,setIsActiveTab]=useState(1)
      return (
        <View style={{flex:1,alignItems:'center'}}>
        {/* <View style={{flex:1,alignItems:'center',backgroundColor:AppColors.offwhite}}> */}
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
    style={{marginTop:15}}
    data={isActiveTab == 1 ? residentUAEList : isActiveTab == 2 ? gccNationalList : otherNationalList}
    extraData={isActiveTab}
    renderItem={({item})=>{
        return(
          <TouchableOpacity
          // style={{ backgroundColor:'yellow'}}
          onPress={() => {
              if (item.nav) {
                  navigation.navigate(item.nav);
              }
          }}
      >
            <View> 

            
            <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between',marginVertical:10}} >
            <View style={styles.textWrapper}>
                   <Text style={styles.text}>{item?.title}</Text> 
                  {/* <Text style={[styles.text, { backgroundColor:'red' }]}>{item?.title}</Text> */}

                </View>
                <View style={styles.caretstyle}>
                <Image
                  source={AppImage.caret}
                  style={styles.caretImage}
                  resizeMode="contain"
                />
                </View>
              </View>
              <View style={{height:0.48,width:'70%',backgroundColor:AppColors.Line,alignSelf:'center',marginVertical:10}}>
            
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
            <View style={{height:0.48,width:244,backgroundColor:AppColors.red,marginRight:30}}>
            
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

       
     flxDirection: 'row',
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
