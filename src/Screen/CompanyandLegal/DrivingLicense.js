import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppColors from '../../Constant/AppColors'
import AppFonts from '../../Constant/AppFonts'

const DrivingLicense = () => {
  return (
    <View style={{flex:1}}>
        <View style={{marginLeft:15,marginTop:5,marginBottom:5}}>
      <Text style={styles.titleText}>Driving License:</Text>
      </View >

      <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:10,
       
      }}></View>

        <Text style={[styles.normaltext,{flex:1}]}>International Customers are allowed to drive with their International driving license. The International driving license or International Drivers Permit must be accompanied by the original domestic license of the driver.</Text>
      </View>
      <View style={{ marginLeft: 45}}>
  <Text>
    <Text style={styles.heading}>FOR UAE RESIDENTS:</Text>
    <Text style={styles.normaltext}> Only UAE license is allowed which must be a minimum of 1 year old from the date of issue. If not, the residents can provide their home country license as a supporting document to rent a car (subject to the approval of insurance company).</Text>
  </Text>
  
</View>


<View style={{flexDirection:'row',}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 5,  
         marginLeft:30
      }}></View>

<View style={{ marginLeft:12,flex:1}}>
  <Text>
    <Text style={styles.heading}>FOR TOURISTS/ VISITORS::</Text>
    <Text style={styles.normaltext}> 
  Citizens of the below countries are allowed to drive with licenses issued from their home countries during their visit to the </Text>
  </Text>
  <Text style={styles.normaltext}>UAE:</Text>
<Text style={styles.normaltext}>Germany, Italy, Switzerland, Poland, Finland, Spain, Holland, Greece, Sweden, Romania, Belgium, Ireland, Turkey, Denmark, Austria, France, UK, Norway, US, Canada, Australia, Singapore, South Korea, New Zealand, Hong Kong, and South Africa. Nationals from Greece, Turkey, Canada, Japan, and South Korea need to obtain the legal translation of driving licenses from their home countries attested from their embassies or consulates in order to be able to drive in the UAE with such permits after their arrival in the country on a visit visa.</Text>
</View>

</View>

    </View>


  )
}

export default DrivingLicense

const styles = StyleSheet.create({
  heading:{
    fontSize:12,
    fontWeight:'600',
    color:'#212529',
  },
  normaltext:{
    fontSize:12,
    fontWeight:'500',
    color:'#212529',
  },
  titleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',

  },


})