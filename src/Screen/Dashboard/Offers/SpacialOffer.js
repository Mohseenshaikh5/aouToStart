import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppImage from '../../../Constant/AppImage'
import AppColors from '../../../Constant/AppColors'
import AppFonts from '../../../Constant/AppFonts'
import BottomTab from '../../../Components/BottomTab'
// import AppFonts from '../../../Constant/AppFonts'
const {width,height}=Dimensions?.get('window')

const SpecialOffers = ({navigation}) => {

  const data= {
    image: AppImage.Car1,
    title: "Nissan X-Terra - Teacher's Offers",
    details: [
      '- Free Additional Driver',
      '- Free Delivery to your Doorstep',
      '- Enjoy a Free Upgrade Voucher for your car for 4 days!',
      '- Flexi KM Packages',
      '- Mileage allowance is 3000km/month. Excess is charged at 50 fills/km.',
      '- (VMD) of AED 50/month to acknowledge your coming or return to UAE.',
      '- Basic Insurance included, but excludes 5% VAT.',
      '- Valid ID showing School Name is required.',
      '- Standard terms and conditions apply.',
      '- Offer Valid till 30th September 2024',
    ],
   text:"Offer Valid Till 30th September 2024"
  }

  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <CustomeHeaderBack
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
        titlestyle={{ fontWeight: '600', fontSize: 16 }}
        rightBtn={
          
          <TouchableOpacity  >
            <Image
              source={AppImage.Language}
              style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.shineblue }}
            />
          </TouchableOpacity>
        }
      />

      <View style={{marginTop:10}}>
        <Text style={styles.heading}>Special Offers</Text>
      </View>

      <View style={styles.OffersContainer}>
        <Image
          source={data.image}
          style={styles.carimage}
        />
        <View style={{marginTop:8,alignSelf:'center'}}>
        <Text style={styles.title}>{data.title}</Text>
        </View>
        {/* Render each detail manually */}
        <FlatList
          data={data.details}
          renderItem={({ item }) => (
            <Text style={styles.detailText}>{item}</Text>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
        <View style={styles.subheading}>
            <Text style={styles.Text}>{data?.text}</Text>
        </View>
        {/* <TouchableOpacity style={styles.enquireButton}
        //  onPress={()=> navigation.navigate("QuotationRequest")}
         >
            <Text style={styles.enquireText}>Enquire Now</Text>
            <Image source={AppImage.threerightarrow} style={{width:24,height:12,resizeMode:"contain",marginLeft:20}}></Image>
            <Image source={AppImage.rightarrowwhiteback} style={{width:30,height:20,resizeMode:"contain",marginLeft:20}}></Image>
      
          </TouchableOpacity>
           */}
           <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.enquireButton} onPress={() => navigation.navigate("QuotationRequest")}>
          <View>
            <Text style={styles.enquireText}>Enquire Now</Text>
          </View>
          <Image source={AppImage.threerightarrow} style={styles.arrowImages} />
          <Image source={AppImage.rightarrowwhiteback} style={styles.arrowImage} />
        </TouchableOpacity>
      </View>
      </View>
      <BottomTab/>
    </View>
  )
}

export default SpecialOffers

const styles = StyleSheet.create({
  heading: {
    fontSize: 16,
    color: AppColors.blue,
    fontWeight: '600',
    fontFamily: AppFonts.RubikBold
  },
  OffersContainer: {
    // width: '90%',
    width: width*0.96,

    backgroundColor: 'white',
    padding: 10,
    // margin: 20,
    borderRadius: 12,
  },
  carimage: {
    height: 165,
    width: 327,
    //width: width*0.85,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  title: {
    fontFamily: AppFonts.MontserratRegular,
     fontSize: 14,
    fontWeight:'700',
    color:'#1F366C' 
  },
  detailText: {
     fontSize: 12,
    color: AppColors.Tab,
    fontWeight:'500',
     fontFamily: AppFonts.MontserratRegular,
     marginTop:5
  },

buttonContainer: {
    alignItems: 'center',  // Center horizontally
    justifyContent: 'center',  // Center vertically
    marginTop: 10,
  },
  enquireButton: {
    backgroundColor: '#1F366C',
    height: 35,
    width: '60%',
    borderRadius: 50,
    // marginTop: 10,
    alignItems: "center",
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: "row",
  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium
  },
 
  arrowImages: {
    width: 25,
    height: 12,
    resizeMode: "contain",
    marginLeft: 20,
  },
  arrowImage: {
    width: 36,
    height: 20,
    resizeMode: "contain",
    marginLeft: 20,
  },
  
  Text:{
    fontFamily: AppFonts.MontserratRegular,
    fontSize: 14,
   fontWeight:'700',
   color:'#1F366C'

  },
  subheading:{
    marginTop:5,
    alignSelf:'center'
  }
})
