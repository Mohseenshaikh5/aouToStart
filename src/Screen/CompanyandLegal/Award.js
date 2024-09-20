
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppImage from '../../Constant/AppImage'
import AppFonts from '../../Constant/AppFonts'
import AppColors from '../../Constant/AppColors'
import BottomTab from '../../Components/BottomTab'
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
            backgroundColor:AppColors.Line
            ,alignSelf:'center',marginTop:20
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

<View style={{ marginLeft: 20, marginTop: 10, marginBottom: 0 }}>
  <Text style={styles.titleText}>AUTOSTRAD RENT A CAR COMPANY SMS – 45001</Text>
</View>

<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>
    Proven Compliance:{' '}
    </Text>
    Our implementation of the ISO 45001:2018 Occupational Health and Safety Management System Certification Standard confirms that our management practices meet and exceed international best practice standards.
Employee Safety and Excellence: This certification underscores our commitment to safeguarding our most valuable asset—our employees—while driving business excellence.
  </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Best Practices in Risk Management:{' '}
    </Text>
    We adhere to the highest standards in health and safety risk management, ensuring robust and effective procedures. </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Commitment to Health and Safety:{' '}
    </Text>
    Our system is meticulously designed to reduce the risks of work-related ill-health and injuries, providing a safe and healthy work environment for all employees. </Text>
</View>
<View style={{height:1,width:335,
            backgroundColor:'#E7E7E9',alignSelf:'center',marginTop:20
        }}></View>
        {/* 2nd certificate */}
        <View style={{alignItems:'center'}}>
  <View style={{marginTop:15}}>              
<Image
 source={AppImage.certificate2}
 style={styles.certificate1}
/>
</View>

</View>

<View style={{ marginLeft: 20, marginTop: 10, marginBottom: 0 }}>
  <Text style={styles.titleText}>AUTOSTRAD RENT A CAR COMPANY EMS – 14001</Text>
</View>

<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>
      Environmental Commitment:{' '}
    </Text>
    The ISO 14001:2015 Certification System enhances our organization’s commitment and proactive approach towards the environment. Reduces the client's financial responsibility for loss or theft to the vehicle to the sum of the deductible.
  </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
     Effective Environmental Management:{' '}
    </Text>
    This certification establishes an effective environmental management system that helps us improve our environmental performance through efficient resource use, compliance with legal and regulatory requirements, gaining a competitive advantage in the market, and winning stakeholder confidence. </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
Continuous Improvement Framework:{' '}
    </Text>
    It provides a framework of requirements to establish, implement, maintain, and continually improve our management system, thereby increasing the organization’s environmental performance. </Text>
</View>
<View style={{height:1,width:335,
            backgroundColor:AppColors.Line,alignSelf:'center',marginTop:20
        }}></View>
        {/* 3rd cirtificate */}
        <View style={{alignItems:'center'}}>
               
  <View style={{marginTop:15}}>              
<Image
 source={AppImage.certificate3}
 style={styles.certificate1}
/>
</View>

</View>

<View style={{ marginLeft: 20, marginTop: 10, marginBottom: 0 }}>
  <Text style={styles.titleText}>OSHAD certificate by the Abu Dhabi Public Health Center (ADPHC).</Text>
</View>

<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>
    Proud Achievement:{' '}
    </Text>
    We are proud to announce that Autostrad has been awarded the OSHAD certificate by the Abu Dhabi Public Health Center (ADPHC).
  </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Commitment to Safety:{' '}
    </Text>
    This certification underscores our unwavering commitment to maintaining the highest standards of occupational safety and health in our workplace. </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Dedication to Well-being:{' '}
    </Text>
    It reflects our dedication to ensuring the well-being of our employees, visitors, and the environment. </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Responsible Organization:{' '}
    </Text>
    With this achievement, we reaffirm our position as a responsible and safety-conscious organization. </Text>
</View>
<View style={{height:1,width:335,
            backgroundColor:AppColors.Line,alignSelf:'center',marginTop:20
        }}></View>
        <View style={{alignItems:'center'}}>
  <View style={{marginTop:15}}>              
<Image
 source={AppImage.certificate4}
 style={styles.certificate1}
/>
</View>

</View>

<View style={{ marginLeft: 20, marginTop: 10, marginBottom: 0 }}>
  <Text style={styles.titleText}>AUTOSTRAD RENT A CAR COMPANY QMS - 9001</Text>
</View>

<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>
    Maintaining Excellence: {' '}
    </Text>
     The ISO 9001:2015 Certification enables our company to uphold excellent procedures to meet customer needs.
  </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Commitment to Quality: {' '}
    </Text>
     This certification highlights our dedication to quality.This certification establishes an effective environmental management system that helps us improve our environmental performance through efficient resource use, compliance with legal and regulatory requirements, gaining a competitive advantage in the market, and winning stakeholder confidence. </Text>
</View>
<View style={{ marginLeft: 28, flexDirection: 'row', flex: 1 }}>
  {/* Bullet point */}
  <View
    style={{
      height: 5,
      width: 5,
      backgroundColor: AppColors?.black,
      borderRadius: 100,
      marginTop: 6,  
    marginRight:5,
    }}
  />

  {/* Text content */}
  <Text style={[styles.normaltext, { flex: 1 }]}>
    <Text style={{ fontSize: 13, fontWeight: '700', color: '#212529' }}>  
    Enhancing Customer Satisfaction: {' '}
    </Text>
    AUTOSTRAD RENT A CAR COMPANY QMS - 9001
Maintaining Excellence: The ISO 9001:2015 Certification enables our company to uphold excellent procedures to meet customer needs.
Commitment to Quality: This certification highlights our dedication to quality.
Enhancing Customer Satisfaction: Implementing the Quality Management System helps us enhance customer satisfaction, achieve consistency, and improve the effectiveness and efficiency of our business performance.</Text></View>
    </ScrollView>
    <BottomTab isSelectedTitle={'Home'} />
    </View>
  )
}

export default Award

const styles = StyleSheet.create({
    container: {
        flex: 1,
       
      },
    
    headerContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        alignItems: 'center',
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
        borderWidth:1,
        borderColor:AppColors.Line,
        height:302,
        backgroundColor:AppColors.white,
         padding: 10,
        
        borderRadius: 13,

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