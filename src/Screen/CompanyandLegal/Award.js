// import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React from 'react'
// import AppImage from '../../Constant/AppImage'
// import AppFonts from '../../Constant/AppFonts'
// import AppColors from '../../Constant/AppColors'
// const {width,height}=Dimensions?.get('window')
// const Award = ({navigation}) => {
//     return (
  
//         <View style={styles.container}>
//         <View style={styles.headerContainer}>
//           <TouchableOpacity onPress={() => navigation.navigate('Companyandlegal')}>
//             <Image source={AppImage.back} style={styles.icon} />
//           </TouchableOpacity>
    
//           <Image source={AppImage.autostradlogo} style={styles.iconn} />
//           <Image source={AppImage.homemessage} style={styles.iconm} />
//         </View>
//         <ScrollView contentContainerStyle={[styles.scrollViewContainer]}>
//         <View style={styles.main}><Text style={styles.maintext}>Autostrad Rent A Car List of Awards</Text></View>
//         <View style={{marginLeft:20}}>
//             <Text style={[styles.normaltext,{flex:1}]}>Since day one we have strived to be the UAE’s most customer-centric company.</Text>
//         </View>
//         <View style={{marginLeft:20}}>
//             <Text style={[styles.normaltext,{flex:1}]}>We’re honoured to be recognized for the work we do on behalf of our customers, employees, partners and communities..</Text>
//         </View>
//         <View style={{marginLeft:20}}>
//             <Text style={[styles.normaltext,{flex:1}]}>Here are some recent awards we’ve received :</Text>
//         </View>
//         <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
//         <View style={styles.LogoContainer}>
// <View>
//     <Image
//     source={AppImage.Award1}
//     style={styles.Award}
//     />
// </View>
// <View style={{marginTop:5}}>
//     <Text style={styles.text}>ZUZUCHE-GOLDEN-AWARDS</Text>
//     <Text style={styles.subtext}>ITC Appreciation Ceremony AWARDS desc</Text>
//     </View>
//  </View>       
// </View>
//  <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
//  <View style={styles.LogoContainer}>
// <View>
//     <Image
//     source={AppImage.Award2}
//     style={styles.Award}
//     />
// </View>
// <View style={{marginTop:5}}>
//     <Text style={styles.text}>ITC Appreciation Ceremony AWARD</Text>
//     <Text style={styles.subtext}>ITC Appreciation Ceremony AWARDS desc</Text>
//     </View>
//  </View>  
//         </View>
//         <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
//  <View style={styles.LogoContainer}>
// <View>
//     <Image
//     source={AppImage.Award3}
//     style={styles.Award}
//     />
// </View>
// <View style={{marginTop:5}}>
//     <Text style={styles.text}>Mea AWARD</Text>
//     <Text style={styles.subtext}>Mea AWARD desc</Text>
//     </View>
//  </View>  
//         </View>
//         <View style={{height:1,width:335,
//             backgroundColor:AppColors.Line,alignSelf:'center',marginTop:20
//         }}></View>
//                 <View style={styles.mainhead}><Text style={styles.maintext}>Autostrad Rent A Car List of Certificates</Text></View>

//     </ScrollView>
//     </View>
//   )
// }

// export default Award

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         // backgroundColor: 'red',
//         // marginTop: 10,
//       },
    
//     headerContainer: {
//         flexDirection: 'row',
//         paddingHorizontal: 20,
//         alignItems: 'center',
//         // marginBottom:20,
//         justifyContent: 'space-between', // Evenly distribute space between elements
//         height: 56, // Height of the header
//       },
//       icon: {
//         width: 17,
//         height: 15,
//         resizeMode: 'contain',
//       },
//       iconm: {
//         width: 24,
//         height: 24,
//         resizeMode: 'contain',
//       },
//       iconn: {
//         width: 200,
//         height: 50,
//         resizeMode: 'contain',
//       },
//       main:{
//         alignSelf:'center',
//         marginVertical: 8,
//       },
//       maintext:{
//     fontSize: 14,
//     fontFamily: AppFonts.RubikMedium,    
//     fontWeight:'700',
//     color:'#1B3D6B',
//     // textAlign: 'center',
//       },
    
//     scrollViewContainer: {
//       paddingBottom:220
//     },
//     normaltext:{
//       fontSize:12,
//       fontWeight:'500',
//       color:'#212529',
//     },
//     LogoContainer:{
//         width: width*0.68,
//         // height:height*0.90,
        
//         height:300,
//         backgroundColor:AppColors.white,
//          padding: 10,
        
//         borderRadius: 13,
//         // marginLeft:10,
//         //  justifyContent:'center',
//          alignItems:'center',
    
//       },
//       Award:{
//         width:245,
//         height:245,
//         borderRadius:13
//       },
//       text:{
//         fontSize:14,
//         fontWeight:'600',
//         color:'#212529', 
//       },
//       subtext:{
//         fontSize:10,
//         fontWeight:'500',
//         color:'#212529', 
//       },
//       mainhead:{
//         alignSelf:'center',
//         marginTop:11,
      
//       }
      
    
// })
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppImage from '../../Constant/AppImage'
import AppFonts from '../../Constant/AppFonts'
import AppColors from '../../Constant/AppColors'
const {width,height}=Dimensions?.get('window')


const Award = ({navigation}) => {
    return (
  
        <View style={styles.container}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Companyandlegal')}>
            <Image source={AppImage.back} style={styles.icon} />
          </TouchableOpacity>
    
          <Image source={AppImage.autostradlogo} style={styles.iconn} />
          <Image source={AppImage.homemessage} style={styles.iconm} />
        </View>
        <ScrollView contentContainerStyle={[styles.scrollViewContainer]}>
        <View style={styles.main}><Text style={styles.maintext}>Autostrad Rent A Car List of Awards</Text></View>
        <View style={{marginLeft:20}}>
            <Text style={[styles.normaltext,{flex:1}]}>Since day one we have strived to be the UAE’s most customer-centric company.</Text>
        </View>
        <View style={{marginLeft:20}}>
            <Text style={[styles.normaltext,{flex:1}]}>We’re honoured to be recognized for the work we do on behalf of our customers, employees, partners and communities..</Text>
        </View>
        <View style={{marginLeft:20}}>
            <Text style={[styles.normaltext,{flex:1}]}>Here are some recent awards we’ve received :</Text>
        </View>
        <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
        <View style={styles.LogoContainer}>
<View>
    <Image
    source={AppImage.Award1}
    style={styles.Award}
    />
</View>
<View style={{marginTop:5}}>
    <Text style={styles.text}>ZUZUCHE-GOLDEN-AWARDS</Text>
    <Text style={styles.subtext}>ITC Appreciation Ceremony AWARDS desc</Text>
    </View>
 </View>       
</View>
 <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
 <View style={styles.LogoContainer}>
<View>
    <Image
    source={AppImage.Award2}
    style={styles.Award}
    />
</View>
<View style={{marginTop:5}}>
    <Text style={styles.text}>ITC Appreciation Ceremony AWARD</Text>
    <Text style={styles.subtext}>ITC Appreciation Ceremony AWARDS desc</Text>
    </View>
 </View>  
        </View>
        <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
 <View style={styles.LogoContainer}>
<View>
    <Image
    source={AppImage.Award3}
    style={styles.Award}
    />
</View>
<View style={{marginTop:5}}>
    <Text style={styles.text}>Mea AWARD</Text>
    <Text style={styles.subtext}>Mea AWARD desc</Text>
    </View>
 </View>  
        </View>
        <View style={{height:1,width:335,
            backgroundColor:AppColors.Line,alignSelf:'center',marginTop:20
        }}></View>
        <View style={{alignItems:'center'}}>
                <View style={styles.mainhead}><Text style={styles.maintext}>Autostrad Rent A Car List of Certificates</Text></View>
  <View style={{marginTop:5}}>              
<Image
 source={AppImage.certificate1}
 style={styles.certificate1}
/>
</View>

</View>
<View style={{marginLeft:20,marginTop:10,marginBottom:0}}>
      <Text style={styles.titleText}>AUTOSTRAD RENT A CAR COMPANY EMS – 14001 </Text></View>
      <View style={{marginLeft:15,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
    
  <Text style={[styles.normaltext,{flex:1}]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>    
     
    Environmental Commitment: </Text>
    
      The ISO 14001:2015 Certification System enhances our organization’s commitment and proactive approach towards the environment.reduces the client's financial responsibility for loss or theft to the vehicle to the sum of the deductible.  </Text>

</View>
    </ScrollView>
    </View>
  )
}

export default Award

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: 'red',
        // marginTop: 10,
      },
    
    headerContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        alignItems: 'center',
        // marginBottom:20,
        justifyContent: 'space-between', // Evenly distribute space between elements
        height: 56, // Height of the header
      },
      icon: {
        width: 17,
        height: 15,
        resizeMode: 'contain',
      },
      iconm: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
      },
      iconn: {
        width: 200,
        height: 50,
        resizeMode: 'contain',
      },
      main:{
        alignSelf:'center',
        marginVertical: 8,
      },
      maintext:{
    fontSize: 14,
    fontFamily: AppFonts.RubikMedium,    
    fontWeight:'700',
    color:'#1B3D6B',
    // textAlign: 'center',
      },
    
    scrollViewContainer: {
      paddingBottom:220
    },
    normaltext:{
      fontSize:12,
      fontWeight:'500',
      color:'#212529',
    },
    LogoContainer:{
        width: width*0.68,
        // height:height*0.90,
        
        height:300,
        backgroundColor:AppColors.white,
         padding: 10,
        
        borderRadius: 13,
        // marginLeft:10,
        //  justifyContent:'center',
         alignItems:'center',
    
      },
      Award:{
        width:245,
        height:245,
        borderRadius:13
      },
      text:{
        fontSize:14,
        fontWeight:'600',
        color:'#212529', 
      },
      subtext:{
        fontSize:10,
        fontWeight:'500',
        color:'#212529', 
      },
      mainhead:{
        alignSelf:'center',
        marginTop:11,
      
      },
      certificate1:{
        height:300,
        width:193,
        resizeMode:''
      },
      titleText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#212529',
    
      },
      
    
})