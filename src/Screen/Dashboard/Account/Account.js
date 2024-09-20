
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import AppColors from '../../../Constant/AppColors';
import AppImage from '../../../Constant/AppImage';
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack';
import BottomTab from '../../../Components/BottomTab';
import CustomeHeaderBackHome from '../../../Components/CustomeHeaderBackHome';
import AppFonts from '../../../Constant/AppFonts';


const Account = ({navigation}) => {
    return (
      <View style={styles.container}>
        <CustomeHeaderBackHome backgroundColor={AppColors.shineblue} title={'My Account'}
        titleColor={AppColors.FullWhite} titlestyle={{fontWeight:600,fontSize:16}}
        rightBtn={
          <TouchableOpacity
        style={{}}
          onPress={()=>{ navigation?.replace("MyDrawer")
          }}
          >
          <Image
          source={AppImage.edit}
          style={{height:15,width:17,resizeMode:'contain',marginRight:10}}
          />
           
          </TouchableOpacity>
        }
        />
        <View style={styles.blueView}>
          <View>
          <Image
                source={AppImage.Person}
                style={{ height: 186, width: 186, borderRadius:50 }}
              />
          </View>
          <View style={{marginTop:15}} >
          <Text style={{fontWeight:500,fontSize:24,color:AppColors.white}}>Shaikh Ameruddin</Text>
          </View>
        </View>
      <View style={styles.whiteView}>
        <ScrollView style={{width:'100%'}}>
        <View style={{marginTop:20,marginLeft:15}}>
        <TouchableOpacity 
          onPress={() => { navigation.navigate('PersonalDetails')}} 
          style={styles.imageContainer}
        >
          <Image
            source={AppImage.PersonalDetails}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Personal Details</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />

        <TouchableOpacity onPress={()=>navigation.navigate('ResidentUAE')} style={styles.imageContainer}>
          <Image
            source={AppImage.Fleet}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Document</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
          
        </TouchableOpacity>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />

        {/* <TouchableOpacity onpress={()=>navigation.navigate('AdditionalDriverDetails')} 
        style={styles.imageContainer}> */}
          <TouchableOpacity 
          onPress={() => navigation.navigate('AddDriver')} 
          style={styles.imageContainer}
        >
          <Image
            source={AppImage.Driver}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Additional Driver</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
       </TouchableOpacity>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />
        <TouchableOpacity 
          onPress={() => navigation.navigate('Bookings')} 
          style={styles.imageContainer}
        >
        {/* <View style={styles.imageContainer}> */}
          <Image
            source={AppImage.Bookings}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Bookings</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        {/* </View> */}
        </TouchableOpacity>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />

        <View style={styles.imageContainer}>
          <Image
            source={AppImage.Fleet}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Invoices</Text>
          </View>
          <View style={{flexDirection:"row",alignItems:"center"}}>
        <Image
        source={AppImage.soon}
        style={{
          width: 25,
          height: 24,
          resizeMode: 'contain',
          marginHorizontal: 10,
        }}
      />
        <Text
          style={{
            fontSize: 10,
            color: '#1F366C', // Red color for "coming soon!" text
            fontFamily: AppFonts.MontserratBold,
            textAlign: 'center',
            marginTop: 5,
          }}>
        coming soon!
        </Text>
        </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </View>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />

        <TouchableOpacity 
          onPress={() => navigation.navigate('BillingAddress')} 
          style={styles.imageContainer}
        >
          <Image
            source={AppImage.billing}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Billing Address</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />
        <TouchableOpacity 
          onPress={() => navigation.navigate('Password')} 
          style={styles.imageContainer}
        >
          <Image
            source={AppImage.password}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Passwords</Text>
          </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={{ height: 0.48, width:244, backgroundColor: AppColors.Line,alignSelf:'center',marginRight:20}} />

        <View style={styles.imageContainer}>
          <Image
            source={AppImage.loyality}
            style={styles.image}
            resizeMode="contain"
          />
          <View style={styles.textWrapper}>
            <Text style={styles.text}>Autostrad Loyalty</Text>
          </View>
          <View style={{flexDirection:"row",alignItems:"center"}}>
        <Image
        source={AppImage.soon}
        style={{
          width: 25,
          height: 24,
          resizeMode: 'contain',
          marginHorizontal: 10,
        }}
      />
        <Text
          style={{
            fontSize: 10,
            color: '#1F366C', // Red color for "coming soon!" text
            fontFamily: AppFonts.MontserratBold,
            textAlign: 'center',
            marginTop: 5,
          }}>
        coming soon!
        </Text>
        </View>
          <Image
            source={AppImage.caret}
            style={styles.caretImage}
            resizeMode="contain"
          />
        </View>
        </View>
        </ScrollView>
</View>
</View>
  );
};

export default Account;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.shineblue,
  },
  blueView: {
    backgroundColor: AppColors.shineblue,
    // height: '40%',
    width: '100%',
    // justifyContent: 'center',
    alignItems: 'center',
    
  },
  whiteView: {
     height: '65%',
    width: '100%',
    borderTopEndRadius: 40,
    borderTopStartRadius: 40,
    backgroundColor: AppColors.white,
   alignItems:'center',
   marginTop:20
    

  },
  imageContainer: {
    // width: '100%',
    //  flexDirection: 'row',
    //  alignItems: 'center',
    //  padding:15,
    
    //  marginLeft: 15
    width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        padding:10,
        
        marginLeft:10
  },
  image: {
    width: 26, 
    height: 23,
  },
  textWrapper: {
    marginLeft: 15,
    flex: 1, 
  },
  text: {
    fontWeight: '500',
    fontSize: 14,
    color: AppColors.Tab,
  },
  caretImage: {
    width: 6,
    height: 10,
    paddingLeft: 70
  },
});
