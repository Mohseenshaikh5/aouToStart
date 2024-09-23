
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppImage from '../../../Constant/AppImage'
import AppColors from '../../../Constant/AppColors'
import AppFonts from '../../../Constant/AppFonts'
import BottomTab from '../../../Components/BottomTab'

const Offers = ({navigation}) => {

  const data = [
    {
      id: '1',
      image: AppImage.Car1,
      title: "Nissan X-Terra - Teacher's Offers",
      text: 'Offer Valid Till 30th September 2024'
    },
    {
      id: '2',
      image: AppImage.Car2,
      title: "Toyota Camry - Special Discount",
      text: 'Offer Valid Till 15th October 2024'
    },
    {
      id: '3',
      image: AppImage.Car3,
      title: "Honda Civic - Summer Offer",
      text: 'Offer Valid Till 31st August 2024'
    },
    {
      id: '3',
      image: AppImage.Car4,
      title: "Honda Civic - Summer Offer",
      text: 'Offer Valid Till 31st August 2024'
    }
  ]

  // Render each card dynamically
  const renderItem = ({ item }) => (
    <View style={styles.OffersContainer}>
      <Image
        source={item.image}
        style={styles.carimage}
      />
      <View style={{ marginTop: 5 }}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <View>
        <Text style={styles.Text}>{item.text}</Text>
      </View>

      {/* Center both buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.more} onPress={() => navigation.navigate("SpecialOffer")} >
          <Text style={styles.moreText}>View More Details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.enquireButton} onPress={() => navigation.navigate("QuotationRequest")}>
          <View>
            <Text style={styles.enquireText}>Enquire Now</Text>
          </View>
          <Image source={AppImage.threerightarrow} style={styles.arrowImages} />
          <Image source={AppImage.rightarrowwhiteback} style={styles.arrowImage} />
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      {/* <CustomeHeaderBack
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
      /> */}
    <View style={{width:'100%',height:60,backgroundColor:AppColors.white,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <TouchableOpacity
 
      onPress={()=>{
        // navigation.goBack()
        navigation?.replace("MyDrawer")
      }}
        
      
      >
      <Image
      source={AppImage.arrow}
      style={{height:15,width:17,marginLeft:10,tintColor:AppColors.shineblue}}
      />
       
      </TouchableOpacity>
   
      <View style={{height:60,width:230}}>
              <Image source={AppImage.autostradlogo} style={{width:'100%',height:'100%',resizeMode:'contain'}}/>
            </View>
   <TouchableOpacity>
            <Image
              source={AppImage.Language}
              style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.shineblue }}
            />
          </TouchableOpacity>
      </View>
      <View style={{ margin: 10 }}>
        <Text style={styles.heading}>Special Offers</Text>
      </View>

      {/* Render FlatList for dynamic cards */}
      <FlatList
        data={data}
        renderItem={renderItem}
      showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ alignItems: 'center' }}
        // ListFooterComponent={()=><View style={{padding:40}}/>}

      />
      {/* <BottomTab/> */}
    </View>
  )
}

export default Offers

const styles = StyleSheet.create({
  heading: {
    fontSize: 16,
    color: AppColors.blue,
    fontWeight: '800',
    fontFamily: AppFonts.RubikBold
  },
  OffersContainer: {
    width: '90%',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10,  // Add spacing between cards
    borderRadius: 12,
  },
  carimage: {
    height: 165,
    width: 327,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  title: {
    fontFamily: AppFonts.MontserratRegular,
    fontSize: 12,
    fontWeight: '700',
    color: '#212529',
  },
  Text: {
    fontSize: 12,
    color: AppColors.Tab,
    fontWeight: '500',
    fontFamily: AppFonts.MontserratRegular,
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
    marginTop: 10,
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
  more: {
    backgroundColor: '#349FD8',

    borderRadius: 50,
    marginTop: 10,
    height: 35,
    width: '60%', // Set the same width as 'Enquire Now'
    alignItems: "center",
    justifyContent: "center",
  },
  moreText: {
    color: AppColors.white,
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
  }
})
