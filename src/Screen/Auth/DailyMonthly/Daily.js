import { StyleSheet, Text, View,TouchableOpacity,TextInput } from 'react-native'
import React from 'react'
import AppColors from '../../../Constant/AppColors'

const Daily = ({setIsActiveTab,isActiveTab,isActive}) => {
    return(
        <View style={{  
          height:'100%',backgroundColor:AppColors.blue,borderRadius:10,borderTopLeftRadius:isActive==1?0:10,borderTopRightRadius:isActive==2?0:10,marginTop:-20}}>
       
          <View style={{width:'60%',backgroundColor:AppColors.faintblue,height:26,borderRadius:20,flexDirection:'row',marginTop:30,display:'flex',alignSelf:'center'}}>
    <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'50%',backgroundColor:isActiveTab==1?'white':AppColors.faintblue,height:26,borderRadius:20
    ,justifyContent:'center'
      ,alignItems:'center',borderWidth:1,borderColor:AppColors.blue}}>
    <Text style={{color:isActiveTab==1?AppColors.self:'black',fontWeight:500,fontSize:12}}>Self Pickup</Text>
    
    
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'60%',backgroundColor:isActiveTab==1?AppColors.faintblue:'white',height:26,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={{color:isActiveTab==1?'black':AppColors.Delivey_to_me,fontWeight:600,fontSize:12}}>Deliver to me</Text>
    </TouchableOpacity>
    </View>
       <View>
            <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
            <View style={{margin:5}}>
                <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Delivey Location</Text> 
                </View>   
            <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
            <TextInput
             style={styles.input}
             placeholder='Enter your text here'
             placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
             /> 
            </View>
            </View>
            <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
            <View style={{margin:5}}>
                <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Drop-Off Date/Time</Text> 
                </View>   
            <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
            <TextInput
             style={styles.input}
             placeholder='Enter your text here'
             placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
             /> 
            </View>
            </View>
            <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
            <View style={{margin:5}}>
                <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Collection Location</Text> 
                </View>   
            <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
            <TextInput
             style={styles.input}
             placeholder='Enter your text here'
             placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
             /> 
            </View>
            </View>
            </View>
            <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
            <View style={{margin:5}}>
                <Text style={{color:AppColors.white,fontWeight:500,fontSize:10}}>Drop Of date/Time</Text> 
                </View>   
            <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
            <TextInput
             style={styles.input}
             placeholder='Enter your text here'
             placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400}}
             /> 
            </View>
            </View>
            
            <View style={{flexDirection:'row',marginTop:20,alignItems:'center'}}> 
              <View style={{marginLeft:15,}}>
               <Text style={{color:AppColors.white,fontWeight:700,fontSize:10}}>Diffrent Drop-off Location?</Text> 
               </View>
            <View style={{width:'50%',backgroundColor:AppColors.faintblue,height:20,borderRadius:20,flexDirection:'row',display:'flex',alignSelf:'center',marginLeft:40}}>
            <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'50%',backgroundColor:isActiveTab==1?'white':AppColors.faintblue,height:20,borderRadius:20
            ,justifyContent:'center'
      ,alignItems:'center',borderWidth:1,borderColor:AppColors.blue}}>
    <Text style={{color:isActiveTab==1?AppColors.black:'black',fontWeight:500,fontSize:12}}>Yes</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'50%',backgroundColor:isActiveTab==1?AppColors.faintblue:'white',height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={{color:isActiveTab==1?'black':AppColors.black,fontWeight:600,fontSize:12}}>No</Text>
    </TouchableOpacity>
    </View>
    </View>
    
    <View style={{flexDirection:'row',alignItems:'center',marginTop:20}}> 
              <View style={{marginLeft:15,width:'15%'}}>
               <Text style={{color:AppColors.white,fontWeight:700,fontSize:10}}>Age</Text> 
               </View>
               <View style={{width:'75%',backgroundColor:AppColors.faintblue,height:20,borderRadius:20,flexDirection:'row',marginLeft:10}}>
            <TouchableOpacity onPress={()=>setIsActiveTab(1)} style={{width:'33.33%',backgroundColor:isActiveTab==1?'white':AppColors.faintblue,height:20,borderRadius:20,justifyContent:'center',alignItems:'center',borderWidth:1,borderColor:AppColors.blue}}>
            <Text style={{color:isActiveTab==1?'black':'black'}}>18-35</Text>
    
    
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(2)} style={{width:'33.33%',backgroundColor:isActiveTab==2?'white':AppColors.faintblue,height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={{color:isActiveTab==2?'black':'black'}}>35-50</Text>
    
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>setIsActiveTab(3)} style={{width:'33.33%',backgroundColor:isActiveTab==3?'white':AppColors.faintblue,height:20,borderRadius:20,justifyContent:'center',alignItems:'center'}}>
    <Text style={{color:isActiveTab==3?'black':'black'}}>50+</Text>
    </TouchableOpacity>
            </View>
              </View> 
              <View style={{marginTop:10,marginLeft:10,justifyContent:'center',marginEnd:10}}>
            <View style={{margin:5}}>
                <Text style={{color:AppColors.coupon,fontWeight:400,fontSize:8}}>Coupon Code</Text> 
                </View>   
            <View style={{width:'100%',backgroundColor:AppColors.white,borderRadius:20}}> 
            <TextInput
             style={styles.input}
             placeholder='Enter your text here'
             placeholderTextColor={{color:AppColors.gray,fontSize:12,fontWeight:400,color:AppColors.coupon}}
             /> 
            </View>
            </View>
            <TouchableOpacity style={{ width:'50%',alignSelf:'center'}}>
          <View style={{justifyContent: 'center',alignItems:'center',height:30, borderRadius:20,width:'50%',backgroundColor:AppColors.golden,width:162,marginTop:20}}>
          <Text style={{color: AppColors.black,fontSize:12,fontWeight:600}}>Find my car</Text>
          </View>
        </TouchableOpacity>
        {/* practice */}
          
    </View>       
      )
}

export default Daily

const styles = StyleSheet.create({
    input: {
        height: 34,
        padding:10
      },
})