import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppColors from '../../Constant/AppColors'

const MethodOfProcessing = () => {
  return (
    <View style={{flex:1}}>
        <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginLeft:10,
       
      }}></View>
      <View style={{marginLeft:7}}>
      <Text style={styles.subtext}>place</Text>
      </View>
    </View>
    <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginLeft:35 ,  
      }}></View>
    <View style={{flex:1,marginLeft:5}}><Text style={styles.normaltext}>The Data is processed at the Data Controller's operating offices and in any other places where the parties involved with the processing are located. For further information, please contact the Data Controller.</Text></View>
    </View>
    <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginLeft:10,
       
      }}></View>
      <View style={{marginLeft:7}}>
      <Text style={styles.subtext}>Retention time</Text>
      </View>
    </View>
    <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginLeft:35 ,  
      }}></View>
    <View style={{flex:1,marginLeft:5}}><Text style={styles.normaltext}>The Data is kept for the time necessary to provide the service requested by the User, or stated by the purposes outlined in this document, and the User can always request that the Data Controller suspend or remove the data.</Text></View>
    </View>
    <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginLeft:10,
       
      }}></View>
      <View style={{marginLeft:7}}>
      <Text style={styles.subtext}>The use of the collected Data</Text>
      </View>
    </View>
    <View style={{marginLeft:30,flexDirection:'row', alignItems: 'flex-start',flex:1}}>
      <View style={{height:5,width:5,backgroundColor:AppColors?.black,borderRadius:100,
        marginTop: 6,  
        marginLeft:35 ,  
      }}></View>
    <View style={{flex:1,marginLeft:5}}><Text style={styles.normaltext}>
    The Data concerning the User is collected to allow the Application to provide its services, as well as for the following purposes: Registration and authentication. The Personal Data used for each purpose is outlined in the specific sections of this document.</Text></View>
    </View>
    </View>
  )
}

export default MethodOfProcessing

const styles = StyleSheet.create({

    normaltext:{
        fontSize:12,
        fontWeight:'500',
        color:'#212529',
      },
      subtext:{
        fontSize:12,
        fontWeight:'600',
        color:'#212529',
      }

})