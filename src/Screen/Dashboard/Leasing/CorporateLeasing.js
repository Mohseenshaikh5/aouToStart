import { FlatList, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppImage from '../../../Constant/AppImage'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppColors from '../../../Constant/AppColors'
import LeasingData from './LeasingData'
import AppFonts from '../../../Constant/AppFonts'
import { CorporateLeasingFleetManagementData } from '../../../Components/Data'
import BottomTab from '../../../Components/BottomTab'
const CorporateLeasing = () => {

  return (
    <View style={{flex:1}}>
      <CustomeHeaderBack
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
        titlestyle={{ fontWeight: '600', fontSize: 16 }}
        rightBtn={
          <TouchableOpacity>
            <Image
              source={AppImage.Language}
              style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.shineblue }}
            />
          </TouchableOpacity>
        }
      />
      
      <ScrollView contentContainerStyle={[styles.scrollViewContainer]}>
      <View style={styles.textContainer}>
        <Text style={styles.mainheading}>CORPORATE LEASING & FLEET MANAGEMENT</Text>
      </View>
      
      
        {/* <FlatList
        data={CorporateLeasingFleetManagementData}
      
      /> */}
        
        <LeasingData item={CorporateLeasingFleetManagementData[0]}/> 
          <View style={{marginTop:10,marginBottom:10}}>
          <ImageBackground
      source={AppImage.bgleasing} 
      style={styles.backgroundImage}
    >
      <View style={styles.textContainer}>
      <Text style={styles.mainText}>Why choose Autostrad Rent A Car?</Text>
      </View>
      <View style={{width:'90%',marginTop:10}}>
        <Text style={styles.descriptionText}>Autostrad Rent A Car has become one of the leading transport solution providers in the UAE market for corporate leasing and fleet management solutions. We provide our services with proven expertise and experience in managing lease operations.</Text>
      </View>
    </ImageBackground>
          </View>
        <LeasingData item={CorporateLeasingFleetManagementData[1]}/> 
        <View style={{height:200,width:100}}></View>
        <LeasingData item={CorporateLeasingFleetManagementData[2]}/> 
        </ScrollView>
        <BottomTab isSelectedTitle={"dfgggg"}/>
    </View>

  )
}

export default CorporateLeasing

const styles = StyleSheet.create({
  mainheading:{
    fontSize: 16,
    color:'#1B3D6B',
    fontWeight:'700',
    fontFamily:AppFonts.RubikBold
  },
  
  textContainer: {
    alignItems: 'center', 
    marginTop:5
  },
  backgroundImage:{
    width:'100%',
     height:311,
    resizeMode:'cover',
  
    justifyContent: 'center', // Vertically center the content
    alignItems: 'center', 
  },
  descriptionText: {
    fontSize: 12,
    fontWeight: '500',
   
 
    color:AppColors.white, // You can change the color as needed
  },
  mainText:{
    fontSize: 16,
    fontWeight: '800',
    color:AppColors.white,

  }, scrollViewContainer: {
    paddingBottom:220
  },
  
})



// const CorporateLeasing = () => {

//   return (
//     <View styels={[styles.Container,{}]}>
//       <CustomeHeaderBack
//         backgroundColor={AppColors.white}
//         title={''}
//         titleColor={AppColors.white}
//         titlestyle={{ fontWeight: '600', fontSize: 16 }}
//         rightBtn={
//           <TouchableOpacity>
//             <Image
//               source={AppImage.Language}
//               style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.shineblue }}
//             />
//           </TouchableOpacity>
//         }
//       />
//       <View styles={{alignSelf:'center'}}>
//         <Text style={styles.mainheading}>CORPORATE LEASING & FLEET MANAGEMENT</Text>
//       </View>
      
//         {/* <FlatList
//         data={CorporateLeasingFleetManagementData}
      
//       /> */}
        
//         <LeasingData/> 
//     </View>
//   )
// }

// export default CorporateLeasing

// const styles = StyleSheet.create({
//   mainheading:{

//     fontSize:16,
//     color:AppColors.blue
//   },
  
//     Container:{
//       flex: 1, // Ensure the container takes full space
       
//       }
  
// })
