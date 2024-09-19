import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppColors from '../../Constant/AppColors'

const PickupReturn = () => {
  return (
    <View style={{flex:1}}>
        <View style={{marginLeft:15,marginTop:5,marginBottom:5}}>
      <Text style={styles.titleText}>Inter Emirates Charges (Pickup-Return) </Text>
      <View style={{}}>
       <Text style={[styles.normaltext,{flex:1}]}>Inter-emirate fees are charged (per trip) if the Emirate where the vehicle is to be picked up is different from the Emirate where it will be returned to. Please call your respective branch to check the specific rates depending on the Emirates you booked.</Text>
      </View >
      <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,  
      }}></View>
      <View>
  <Text style={styles.normaltext}>
    Rates range from 
    <Text style={{ fontSize: 13,fontWeight:600,color:'#212529' }}> AED 50 – 200 </Text>
    per trip and will be charged depending on which Emirates is booked.
  </Text>
 </View>
 </View>
  <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  Below are the Emirates where we have branches:</Text>
</View>
<View style={{marginLeft:40,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  Abu Dhabi, Al Ain, and Ruwais</Text>
</View>
<View style={{marginLeft:40,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  Dubai & Northern Emirates: Dubai, Sharjah, Fujairah & Ras Al Khaimah</Text>
</View>

 </View>
 <View style={{marginLeft:15,marginTop:0,marginBottom:0}}>
      <Text style={styles.titleText}>INSURANCE Note: </Text>
      <View style={{}}>
       <Text style={[styles.normaltext,{flex:1}]}> A valid police report is mandatory. Please check with the agent at the rental branch for more information.</Text>
      </View >
   </View> 
   <View style={{marginLeft:15,marginTop:5,marginBottom:0}}>
      <Text style={styles.titleText}>CDW (COLLISION DAMAGE WAIVER) </Text>
      <View style={{}}>
      <Text style={styles.normaltext}>
      Renters can purchase a Collision Damage Waiver for additional coverage and fee on top of the car rental amount with the exception of the Luxury vehicle group. With the purchase of CDW, your Damage Liability Fee is reduced to the amount
    <Text style={{ fontSize: 13,fontWeight:600,color:'#212529' }}> AED500 – AED1000 </Text>
    depending on the vehicle group:
  </Text>
  </View>
 </View >
 <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  AED 25 + VAT per day - For compact (4-5 door, automatic) vehicle groups.</Text>
</View>
<View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  AED 30 + VAT per day - For economy SUV and standard (4-5 door) vehicle groups.</Text>
</View>
<View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  For economy (4-5 door, automatic) vehicle groups, the charge varies from AED 25 + VAT per day to AED 40 + VAT per day.</Text>
</View>
<View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
 
AED 50 + VAT per day - For intermediate (4-5 door), intermediate SUV, and premium Wagon groups.</Text>
</View>
<View style={{marginLeft:15,marginTop:5,marginBottom:0}}>
      <Text style={styles.titleText}>SUPER CDW </Text>
      <View style={{}}>
      <Text style={[styles.normaltext,{flex:1}]}>
      Additional purchase of Super CDW, with the exception of Luxury vehicle group,<Text style={{ fontSize: 13,fontWeight:700,color:'#212529' }}>reduces the customer’s liability to ZERO. </Text>
      Renters will not be paying anything to Autostrad for damage or repairs. NOTE: A valid police report is mandatory. The insurance will not be valid if the police report is not provided.
  </Text>
  </View>
 </View >
 <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  AED 40 + VAT per day - For compact (4-5 door, automatic) vehicle groups.</Text>
</View>
<View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  AED 50 + VAT per day - For economy SUV and standard (4-5 door) vehicle groups.AED 30 + VAT per day - For economy SUV and standard (4-5 door) vehicle groups.</Text>
</View>
<View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={styles.normaltext}>
  For economy (4-5 door, automatic) vehicle groups, the charge varies from AED 40 + VAT per day to AED 70 + VAT per day.</Text>
</View>
<View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={[styles.normaltext,{flex:1}]}>
 
  AED 100 + VAT per day - For intermediate (4-5 door), intermediate SUV, and premium Wagon groups.</Text>
</View>
<View style={{marginLeft:18,flexDirection:'row', alignItems: 'flex-start'}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
  <Text style={[styles.normaltext]}>
 
  Above CDW/ SCDW options are NOT available for certain vehicle groups. Please confirm it at the branch.</Text>
</View>
<View style={{marginLeft:28,marginBottom:0}}>
<Text style={[styles.normaltext]}>The above-given options may not cover Glass, Tyres, the under-body of the car, and other accessories.</Text>
</View>
<View style={{marginLeft:15,marginTop:5,marginBottom:0}}>
      <Text style={styles.titleText}>INSURANCE EXCESS </Text>
     
  <View>
  <Text style={styles.normaltext}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>
    If CDW/ SCDW is NOT purchased,
    </Text>
    the customer will be responsible for the settlement or payment of the insurance excess or deductible amount which is listed on the Vehicle Hire Agreement, in the event of any damage or loss [including fire and theft] caused to the vehicle, provided it is used, operated or driven in conformity with the vehicle agreement. NOTE: A valid police report is mandatory.
  </Text>
</View>


      <View>
      <Text style={[styles.normaltext,{flex:1}]}>
      The following excess amounts are applicable if <Text style={{ fontSize: 13,fontWeight:700,color:'#212529' }}>CDW/ SCDW </Text>
      is not availed:
  </Text>
  </View>
  <View>
      <Text style={styles.normaltext}>
      The maximum excess amount range from <Text style={{ fontSize: 13,fontWeight:700,color:'#212529' }}>AED 2000 + VAT upto AED 5000 + VAT </Text>
      depending on the vehicle group.
  </Text>
  </View>
  <View>
  <Text style={styles.normaltext}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>
      Note: 
    </Text>
    A valid police report is mandatory. Please check with the agent at the rental branch for more information.
  </Text>
</View>
<View style={{marginLeft:15,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:5,
        
          
      }}></View>
     
     {/* <View> */}
  <Text style={[styles.normaltext,{flex:1}]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>    
 Theft Waiver -
    </Text>
     reduces the client's financial responsibility for loss or theft to the vehicle to the sum of the deductible.  </Text>
{/* </View> */}
</View>
<View style={{marginLeft:15,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginRight:4,
        
          
      }}></View>
     
     {/* <View> */}
  <Text style={[styles.normaltext,{flex:1}]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>    
     
    Third-Party Liability Insurance (TPL) 
    </Text>
       is included in your rental amount.</Text>{/* </View> */}
</View>
 </View >
 </View >
  
    
  )
}

export default PickupReturn

const styles = StyleSheet.create({
    titleText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#212529',
    
      },
      normaltext:{
        fontSize:12,
        fontWeight:'500',
        color:'#212529',
      },
    

})