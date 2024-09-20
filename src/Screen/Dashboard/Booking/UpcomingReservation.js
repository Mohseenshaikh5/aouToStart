import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppImage from '../../../Constant/AppImage'
import AppColors from '../../../Constant/AppColors'
import AppFonts from '../../../Constant/AppFonts'
import BottomTab from '../../../Components/BottomTab'

const data=[
    {
        id: '1',
        title1: "Pick Up Location",
        text1: 'Abu Dhabi International Airport - Meet & Greet',
        title2:'Pick Up Location Time',
        text2:'Saturday, Aug 31, 2024 09:45AM',
        
      },   
      {
        id: '2',
        title1: "Drop Off Location",
        text1: 'Dubai South',
        title2:'Drop Off Time',
        text2:'Thursday, Sep 12, 2024 12:00PM',
        
      },   
]

const UpcomingReservation = ({navigation}) => {

   
    const renderItem = ({ item }) => (
        <View style={{marginTop:7}}>
          <View style={{marginVertical:4}}><Text style={styles.title}>{item.title1}</Text></View>
          <View style={{flex:1}}><Text style={styles.normaltext}>{item.text1}</Text></View>
          <View style={{marginVertical:5}}><Text style={styles.title}>{item.title2}</Text></View>
          <View><Text style={styles.normaltext}>{item.text2}</Text></View>
          {item.id === '1' && (
            <View
              style={{
                height: 0.48,
                width: 244,
                backgroundColor: AppColors.Line,
                marginTop: 11,
              
                alignSelf: 'center',
              }}
            />
          )}
        </View>
      )

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>

      <View style={styles.main}><Text style={styles.maintext}>Upcoming Reservations</Text></View>
      <View style={styles.mapContainer}>
        <View style={{}}>
          <Text style={styles.heading}>Mitsubishi Attrage</Text>
          </View>
          <View style={{}}>
          <Image
          source={AppImage.Carlistingcar}
          style={styles.car}
          />

</View>
<View>
    <Text style={styles.heading}>
    Reservation Number:
    </Text>
</View>
<View><Text style={styles.normaltext}>ARC14613</Text></View>
<View
  style={{
  height: 0.48,
  width: 244,
  backgroundColor: AppColors.Line,
  marginTop: 10,
  alignSelf: 'center',
  }}></View>
  <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
         <TouchableOpacity style={styles. Extend} onPress={()=>navigation.navigate("DetailedBlog")} >
            <Text style={styles.moreText}> Extend Reservation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles. Cancel} onPress={()=>navigation.navigate("DetailedBlog")} >
            <Text style={styles.moreText}> Cancel Reservation</Text>
          </TouchableOpacity>
        
        
</View>
<BottomTab isSelectedTitle={'Home'} />
      </View>
  )
}

export default UpcomingReservation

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
      Container: {
        flex: 1,
        // marginTop: 10,
        // padding: 10,
      },
      mapContainer:{

      
     width: '87%',
    backgroundColor: AppColors.white,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: AppColors.Line,
    borderRadius: 14,
    paddingTop: 10,
    paddingBottom: 20,
    // marginTop: 10,
    justifyContent:'center',
    alignItems:'center'
      },
      car:{
        width:293,
        height:121,
        resizeMode:'contain'

      },
      main:{
        alignSelf:'center',
        marginVertical: 8,
      },
      maintext:{
    fontSize: 14,
    fontFamily:AppFonts.RubikSemiBold,    
    fontWeight:'700',
    color:'#1B3D6B',
    // textAlign: 'center',
      },
      title:{
        fontSize: 12,
        // fontFamily: AppFonts.MontserratBold,
        fontWeight:'800',
        color:'#212529',
      },
      normaltext:{
        fontSize: 12,
        // fontFamily: AppFonts.MontserratBold,
        fontWeight:'500',
        color:'#212529',
    
      },
      heading:{
        fontSize: 14,
        fontFamily: AppFonts.MontserratBold,
        fontWeight:'700',
        color:'#212529', 
      },
      Extend: {
        backgroundColor: '#1F366C',
        borderRadius: 50,
        marginBottom: 5,
        height:30,
        alignItems:"center",
        justifyContent:"center",
        width:"70%",
        alignSelf:"center",
      
      },
      moreText: {
        color: AppColors.white,
        textAlign: 'center',
        fontSize: 10,
        fontFamily:AppFonts.RubikMedium
    
      },
      Cancel: {
        backgroundColor: '#FF0101',
        borderRadius: 50,
        height:30,
        alignItems:"center",
        justifyContent:"center",
        width:"70%",
        alignSelf:"center"
      },
    
})