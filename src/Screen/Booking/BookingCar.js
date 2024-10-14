import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';

import {useNavigation} from '@react-navigation/native';
import BottomTab from '../../Components/BottomTab';

const cars = [
  {
    id: '1',
    name: 'Mitsubishi Attrage',
    price: '2100 / Month (VAT Excl)',
    image: AppImage.Carlistingcar,
    ac: true,
    transmission: 'Auto',
    seats: 5,
    text:"Value Deal"
  },
  {
    id: '2',
    name: 'Toyota Fortuner',
    price: '2500 / Month (VAT Excl)',
    image: AppImage.Carlistingcar,
    ac: true,
    transmission: 'Auto',
    seats: 7,
     text:"Popular"
  },
  // Add more car objects as needed
];
const data=[
  {
    id:'1',
    title:'Pick Up Location Time',
    image: AppImage.locationn,
    text:"Pick-Up Location",
    country:'Dubai'

},
{
  id:'2',
  title:'Return Location Time',
  image: AppImage.locationn,
  text:"Return Location",
  country:'Dubai'

}, {
  id:'3',
  title:'Return Location',
  image: AppImage.locationn,
  text:"Return Location",
  country:'Sharjha'

},
{
  id:'4',
  title:'Return Date / Time',
  image: AppImage.calender,
  text:"Return Date / Time",
  country:'07 Dec 2024, 11:00 AM'

},]

const BookingCar = () => {
  const navigation = useNavigation();
  const CarItem = ({car}) => (
    <View style={styles.carCard}>
      <View style={styles.feature}>
        <Text style={styles.moreText}>{car?.text}</Text>
      </View>
      <Text style={styles.carName}>{car.name}</Text>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text
          style={{
            color: '#212529',
            fontSize: 12,
            fontFamily: AppFonts.MontserratMedium,
            paddingRight: 10,
          }}>
          Economy Cars
        </Text>
        <Text
          style={{
            color: '#212529',
            fontSize: 12,
            fontFamily: AppFonts.MontserratMedium,
            borderLeftColor: '#E7E7E9',
            borderLeftWidth: 1,
            paddingLeft: 10,
          }}>
          Group B
        </Text>
      </View>
      <Image source={car.image} style={styles.carImage} />

      <View style={styles.carInfo}>
        <View style={styles.featureContainer}>

          <Image
            source={AppImage.Suitecase}
            style={{width: 34, height: 24, resizeMode: 'contain'}}
          />
          <Text style={[styles.featureIcontext]}>
            {car.ac ? '2 Suitcases' : 'No AC'}
          </Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Auto}
            style={{width: 26, height: 24, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>{car.transmission}</Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Door}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>4Doors</Text>
        </View>
      </View>
      <View style={styles.carInfo}>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.petrol}
            style={{width: 34, height: 24, resizeMode: 'contain'}}
          />
          <Text style={[styles.featureIcontext]}>
            {car.ac ? 'Petrol' : 'No AC'}
          </Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Seat}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>5 </Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Ac}
            style={{width: 34, height: 24, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>AC</Text>
        </View>
      </View>
      {/* <Text style={styles.carPrice}>{car.price}</Text> */}

      <TouchableOpacity
  style={styles.enquireButton}
  onPress={() => navigation.navigate('BookingAfter', { paymentMethod: 'Pay Now' })}>
  <Text style={styles.enquireText}>PAY NOW AED 75</Text>
  <Image
    source={AppImage.threerightarrow}
    style={{
      width: 24,
      height: 12,
      resizeMode: 'contain',
      marginLeft: 20,
    }} />
  <Image
    source={AppImage.rightarrowwhiteback}
    style={{
      width: 30,
      height: 20,
      resizeMode: 'contain',
      marginLeft: 20,
    }} />
</TouchableOpacity>

<TouchableOpacity
  style={styles.enquireButton}
  onPress={() => navigation.navigate('BookingAfter', { paymentMethod: 'Pay Later' })}>
  <Text style={styles.enquireText}>PAY LATER AED 79</Text>
  <Image
    source={AppImage.threerightarrow}
    style={{
      width: 24,
      height: 12,
      resizeMode: 'contain',
      marginLeft: 20,
    }} />
  <Image
    source={AppImage.rightarrowwhiteback}
    style={{
      width: 30,
      height: 20,
      resizeMode: 'contain',
      marginLeft: 20,
    }} />
</TouchableOpacity>

      <TouchableOpacity style={styles.more} onPress={openModaltwo}>
        <Text style={styles.enquireText}>More Details </Text>
        <Image
          source={AppImage.Plus}
          style={{width: 6, height: 6, resizeMode: 'contain'}}
        />
      </TouchableOpacity>
    </View>
  );
  const sortOptions = [
    {id: '1', label: 'Price - high to low'},
    {id: '2', label: 'Price - low to high'},
  ];

  const renderSortOption = ({item}) => (
    <TouchableOpacity
      style={styles.option}
      // onPress={() => onSelectSortOption(item.label)}
    >
      <Text style={styles.optionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  const [isModalVisiblethree, setModalVisiblethree] = useState(false);

  const openModalthree = () => {
    setModalVisiblethree(true);3
  };

  const closeModalthree = () => {
    setModalVisiblethree(false);
  };

  const [isModalVisibletwo, setModalVisibletwo] = useState(false);

  const openModaltwo = () => {
    setModalVisibletwo(true);
  };

  const closeModaltwo = () => {
    setModalVisibletwo(false);
  };
  const [isModalVisible, setModalVisible] = useState(false);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const handleSortSelection = sortOption => {
    console.log('Selected sort option:', sortOption);
    closeModal(); // Close modal after selection
  };
  const safetyFeatures = [
    'The vehicles shown are examples. Specific make/model within a car class may vary in availability and features such as passenger seating, luggage capacity, equipment and mileage.',
    'For vehicles with 3rd row seating, the luggage capacity will vary when the 3rd row is upright and/or folded down.',
    'For 15-passenger vehicles, the luggage capacity may be limited compared to 12-passenger vehicles.',
  ];



  const [isExpanded, setIsExpanded] = useState(false); // State to toggle visibility
  const [isEditVisible, setIsEditVisible] = useState(true);

  // Function to toggle visibility and caret icon
  const toggleDetails = () => {
    setIsExpanded(!isExpanded);
    
  };
  // const toggleAdditionalData = () => {
  //   setIsVisible(!isVisible);
  // };

  const renderSaftyFeatureItem = ({item}) => (
    <View style={styles.keyFeatureItem}>
      <Text style={styles.keyFeatureText}>• {item}</Text>
    </View>
  );
 
  const renderItem = ({ item }) => (
    <View>
  <View style={{marginTop:4}}><Text style={styles.title}>{item?.title}</Text></View>
  <View style={styles.list}>
   <View style={{flexDirection:'row'}}>
     <Image
     source={item?.image}
     style={styles.locationicon}
     />
     <Text style={styles.text}>{item?.text}</Text>
   </View>
   <View style={{marginTop:5}}><Text style={styles.countrytext}>{item?.country}</Text></View>
  </View>
  </View>

  );

  return (
    <View style={styles.container}>
      
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => {
          // navigation.goBack()
          navigation?.replace("MyDrawer")
        }}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
     {/*  */}
      <TouchableOpacity onPress={toggleDetails} style={{ backgroundColor: 'white', padding: 10, width: '88%', alignSelf: 'center', marginBottom: 5, borderRadius: 12, borderWidth: 1, borderColor: AppColors.Line}}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={styles.subtext}>Your Plan</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {isExpanded && (
          <TouchableOpacity 
          onPress={()=>{
            setIsEditVisible(true)
          }}
          // <TouchableOpacity style={{display:'none'}}
            // Add your Edit action here
          >  
            <Image
              source={AppImage.Eddit} 
              style={styles.Edditicon} 
            />
          </TouchableOpacity>
          )}
          {/* <TouchableOpacity onPress={toggleDetails}> */}
          <TouchableOpacity>
            <Image
              source={isExpanded ? AppImage.Downcarret : AppImage.upcarret} // Toggle caret icon
              style={styles.downcarreticon}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Conditionally render the details based on isExpanded */}
      {/* {isExpanded && (
        <> */}
   
        
          {isExpanded &&  ( 

        <>
               <View style={{ marginBottom: 4 }}>
            <Text style={styles.normaltext}>Plan for 2 Month</Text>
           </View>
           {!isEditVisible?
        <View >
        {/* <View style={{display:'none'}}> */}
          <View style={styles.line}></View>
          <View style={{ marginTop: 8, marginBottom: 8 }}>
            <Text style={styles.maintext}>Pick Up Location</Text>
            <Text style={styles.detailstext}>Dubai</Text>
            <Text style={styles.maintext}>Pick Up Location Time</Text>
            <Text style={styles.detailstext}>Mon, 07 Oct, 2024 at 11:00</Text>
          </View>
          <View style={styles.line}></View>
          <View style={{ marginTop: 8 }}>
            <Text style={styles.maintext}>Return Location</Text>
            <Text style={styles.detailstext}>Sharjah</Text>
            <Text style={styles.maintext}>Return Time</Text>
            <Text style={styles.detailstext}>Sat, 07 Dec, 2024 at 11:00</Text>
          </View>
          </View>:
          <View>
            <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
     <View style={styles.footer}>
  
  <TouchableOpacity
          style={styles.closeButton}
          // onPress={() => setModalVisible(false)}
          onPress={() =>setIsEditVisible(false)}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
  <TouchableOpacity
            onPress={() =>setIsEditVisible(false)}

  style={styles.applyButton}>
    <Text style={styles.applyButtonText}>Apply</Text>
  </TouchableOpacity>
</View>
</View>}
        </>
        

      )}
    </TouchableOpacity>
     
    


      <FlatList
        // horizontal
        data={cars}
        renderItem={({item}) => <CarItem car={item} />}
        keyExtractor={item => item.id}
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
        ListFooterComponent={()=><View style={{marginBottom:150}}></View>}
showsVerticalScrollIndicator={false}
        // ListHeaderComponent={()=><View style={{paddingLeft:10}}></View>}
        // ListFooterComponent={()=><View style={{paddingRight:10}}></View>}
      />
      {/* <FlatList
        horizontal
        data={cars}
        renderItem={({ item }) => <CarItem car={item} />}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}
        ListHeaderComponent={()=><View style={{paddingLeft:10}}></View>}
        ListFooterComponent={()=><View style={{paddingRight:10}}></View>}
      /> */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={closeModal}>
        <TouchableOpacity style={styles.modalContainer} onPress={closeModal}>
          <TouchableOpacity
            style={styles.modalContent}
            onPress={openModal}
            activeOpacity={1}>
            <Text style={styles.headerTextt}>Sort By</Text>
            <FlatList
              data={sortOptions}
              keyExtractor={item => item.id}
              renderItem={renderSortOption}
            />
            <View style={{paddingBottom: 10}} />
          </TouchableOpacity>
          {/* <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity> */}
        </TouchableOpacity>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisibletwo}
        onRequestClose={closeModaltwo}>
        <TouchableOpacity
          style={styles.modalContainertwo}
          onPress={closeModaltwo}>
          <View style={[styles.carCardtwo, {padding: 20}]}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom:10
              }}>
              <Text style={styles.carName}>Car Features</Text>

              <Image
                source={AppImage.closee}
                style={{width: 21, height: 20, resizeMode: 'contain'}}
              />
            </View>
            {/* <Image source={e} style={styles.carImage} /> */}

            <View style={styles.carInfo}>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Suitecase}
                  style={{width: 34, height: 24, resizeMode: 'contain'}}
                />
                <Text style={[styles.featureIcontext]}>2 Suitcases</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.petrol}
                  style={{width: 26, height: 24, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>Petrol</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.CruiseCntrl}
                  style={{width: 24, height: 24, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>Cruise Control</Text>
              </View>
            </View>
            <View style={styles.carInfo}>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Door}
                  style={{width: 26, height: 24, resizeMode: 'contain'}}
                />
                <Text style={[styles.featureIcontext]}>4 Doors</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Ac}
                  style={{width: 34, height: 24, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>AC</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Seat}
                  style={{width: 17, height: 23, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>5</Text>
              </View>
            </View>
            <View style={styles.carInfo}>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Airbag}
                  style={{width: 34, height: 24, resizeMode: 'contain'}}
                />
                <Text style={[styles.featureIcontext]}>Petrol</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Auto}
                  style={{width: 26, height: 24, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>Auto</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.bluetooth}
                  style={{width: 24, height: 24, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>Bluetooth</Text>
              </View>
            </View>
            {/* <Text style={styles.carPrice}>{car.price}</Text> */}

            <Text
              style={[
                {
                  marginTop: 10,
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikMedium,
                  paddingTop:10,
                  paddingBottom:5
                },
              ]}>
              Please Note:
            </Text>
            <FlatList
              data={safetyFeatures}
              renderItem={renderSaftyFeatureItem}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </TouchableOpacity>
      </Modal>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisiblethree}
        onRequestClose={closeModalthree}>
        <TouchableOpacity
          style={[styles.modalContainertwo,]}
          onPress={closeModalthree}>
          <View
            style={{
              backgroundColor: '#fff',
             
              
              marginHorizontal: 5,

              shadowColor: '#000',
              shadowOpacity: 0.1,
              shadowOffset: {width: 0, height: 2},
              shadowRadius: 8,
              elevation: 5,
              borderRadius:10
             
            }}>
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#E7E7E9',
              }}>
              <View
                style={{
                  padding: 10,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.carName}>Your Plan</Text>

                <Image
                  source={AppImage.closee}
                  style={{width: 21, height: 20, resizeMode: 'contain'}}
                />
              </View>
            </View>
            {/* <Image source={e} style={styles.carImage} /> */}
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#E7E7E9',
                marginHorizontal: 20,
                paddingVertical: 10,
              }}>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratMedium,
                  color: '#212529',
                  fontSize: 14,
                }}>
                Plan for 1 Days
              </Text>
            </View>

            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#E7E7E9',
                marginHorizontal: 20,
                paddingVertical: 5,
              }}>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratSemiBold,
                  color: '#212529',
                  fontSize: 14,
                }}>
                Pick Up Location 
              </Text>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratMedium,
                  color: '#212529',
                  fontSize: 12,
                  marginTop: 2,
                }}>
                Dubai South
              </Text>
            </View>
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#E7E7E9',
                marginHorizontal: 20,
                paddingVertical: 5,
              }}>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratSemiBold,
                  color: '#212529',
                  fontSize: 14,
                }}>
                Pick Up Location 
              </Text>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratMedium,
                  color: '#212529',
                  fontSize: 12,
                  marginTop: 2,
                }}>
                Fri, 13 Jan, 2024 at 11:00
              </Text>
            </View>
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#E7E7E9',
                marginHorizontal: 20,
                paddingVertical: 5,
              }}>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratSemiBold,
                  color: '#212529',
                  fontSize: 14,
                }}>
                Return Location
              </Text>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratMedium,
                  color: '#212529',
                  fontSize: 12,
                  marginTop: 2,
                }}>
                Abu Dhabi International Airport - Meet & Greet
              </Text>
            </View>

            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#E7E7E9',
                marginHorizontal: 20,
                paddingVertical: 10,
              }}>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratSemiBold,
                  color: '#212529',
                  fontSize: 14,
                }}>
                Return Time
              </Text>
              <Text
                style={{
                  fontFamily: AppFonts.MontserratMedium,
                  color: '#212529',
                  fontSize: 12,
                  marginTop: 2,
                }}>
                Fri, 14 Jan, 2024 at 11:00
              </Text>
            </View>

            {/* <TouchableOpacity
              onPress={openModalthree}
              activeOpacity={1}
              style={{
                backgroundColor: AppColors.lightblue,
                height: 40,

                width: '100%',
              

                alignItems: 'center',
                justifyContent: 'center',
                borderBottomLeftRadius:10,
                borderBottomRightRadius:10
              
              }}>
              <Text style={[styles.moreText, {fontSize: 14}]}>
              
                View  Summary
              </Text>
            </TouchableOpacity> */}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* <TouchableOpacity
        onPress={openModalthree}
        activeOpacity={1}
        style={{
          backgroundColor: AppColors.lightblue,
          height: 30,
          position: 'absolute',
          bottom: 130,
          width: '70%',
          borderBottomWidth: 1,
          borderBottomColor: '#E7E7E9',
          borderRadius: 20,
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
        }}>
        <Text style={[styles.moreText, {fontSize: 14}]}> View Plan Summary </Text>
      </TouchableOpacity> */}

      <View
        style={{
          backgroundColor: 'white',
          height: 40,
          position: 'absolute',
          bottom: 80,
          width: '100%',
          borderBottomWidth: 1,
          borderBottomColor: '#E7E7E9',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
        }}>
        <TouchableOpacity onPress={openModal}>
          <Image
            source={AppImage.filter}
            style={{width: 23, height: 16, resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
        <TouchableOpacity onPress={() => navigation.navigate('Group')}>
          <Image
            source={AppImage.filtr}
            style={{width: 23, height: 16, resizeMode: 'contain'}}
          />
        </TouchableOpacity>
      </View>
      <BottomTab  />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7E7E9',
  },
  flatList: {
    paddingHorizontal: 20,
   
  },
  carCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 5,
    
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
    elevation: 5,
    marginBottom:5,
    alignItems: 'center',
    // marginVertical:10
  },
  carCardtwo: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 5,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 10,
  },
  carImage: {
    width: 250,
    height: 130,
    resizeMode: 'contain',
  },
  carName: {
    fontSize: 16,
    fontFamily: AppFonts.RubikSemiBold,

    color: AppColors.Tab,
    textAlign: 'center',
  },
  carPrice: {
    fontSize: 10,
    color: AppColors.Tab,
    fontFamily: AppFonts.RubikMedium,
    marginTop: 5,
    textAlign: 'center',
  },
  carInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignSelf: 'center',
  },
  featureContainer: {
    alignItems: 'center',
    paddingHorizontal: 10,
    width: '26%',
  },
  featureIcon: {
    width: 30,
    height: 30,
    marginBottom: 5,
  },
  enquireButton: {
    backgroundColor: '#1F366C',
    height: 30,
    borderRadius: 50,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  more: {
    backgroundColor: '#349FD8',
    borderRadius: 50,
    marginTop: 10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '50%',
    flexDirection: 'row',
  },
  feature: {
    backgroundColor: '#349FD8',
    borderBottomRightRadius: 50,
    borderBottomLeftRadius: 50,
    marginTop: -10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
  },
  moreText: {
    color: AppColors.white,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  featureIcontext: {
    color: AppColors.Tab,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: AppFonts.RubikMedium,
  },
  headerContainer: {
    flexDirection: 'row',

    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 20,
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
  headerText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikMedium,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.blue,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',

    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  modalContainertwo: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 30,
  },
  modalContentwo: {
    backgroundColor: 'white',

    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  option: {
    paddingVertical: 5,
  },
  optionText: {
    color: '#212529',
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 12,
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  closeButton: {
    backgroundColor: 'white',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: 'blue',
  },
  openButton: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
  },
  openButtonText: {
    color: 'white',
    fontSize: 16,
  },
  headerTextt: {
    color: '#212529',
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingTop: 20,
    paddingLeft: 20,
    paddingBottom: 20,
  },
  keyFeatureItem: {
    marginHorizontal: 10,
  },
  keyFeatureText: {
    color: '#212529',
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
    lineHeight: 16,
  },
  // 
  downcarreticon:{
    height:10,
  width:10,
  
    resizeMode:'contain'
  },
  Edditicon:{
  height:17,
  width:17,
  resizeMode:'contain',
  marginRight:10  
  },
  subtext:{
    fontSize:14,
    fontWeight:'600',
    color:'#212529'
  },
  normaltext:{
    fontSize:14,
    fontWeight:'500',
    color:'#212529' ,
    marginTop:5 
  },
  maintext:{
    fontSize:12,
    fontWeight:'700',
    color:'#212529', 
    marginTop:5
  },
  detailstext:{
    fontSize:12,
    fontWeight:'500',
    color:'#212529' ,
    marginTop:5 
  },
  line:{
    height:1,
    width:275,
    backgroundColor:'#E7E7E9',
    alignSelf:'center',
    marginTop:8
  },
  list:{
    width:'100%',
    backgroundColor:'white',
    marginTop:5,
    borderWidth:1,
    borderRadius:12,
    borderColor:'#1F366C',
    padding:10,
  
  },
  title:{
    fontSize:12,
    fontWeight:'600',
    color:'#212529' ,
  },
  locationicon:{
    width:13,
    height:12,
    resizeMode:'contain'
  },
  text:{
    fontSize:10,
    fontWeight:'500',
    color:'#212529' ,
    marginLeft:5
  },
  countrytext:{
    fontSize:12,
    fontWeight:'600',
    color:'#212529' ,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // paddingHorizontal: 20,
    // paddingVertical: 30,
    // position: 'absolute',
    // bottom: 0,
    width: '100%',
    marginTop:20,
    
    
  
  },
  closeButton: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: '50%',
    height: 30,
    borderWidth:1,
    borderColor:'#E7E7E9',
    
    
  },
  closeButtonText: {
    fontSize: 12,
    color: '#000',
    fontFamily: AppFonts.RubikMedium,
    
  },
  applyButton: {
    backgroundColor: '#349FD8',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: '50%',
    height: 30,
    marginLeft:3,
    
    
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
});

export default BookingCar;
