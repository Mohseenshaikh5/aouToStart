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
  },
  {
    id: '2',
    name: 'Toyota Fortuner',
    price: '2500 / Month (VAT Excl)',
    image: AppImage.Carlistingcar,
    ac: true,
    transmission: 'Auto',
    seats: 7,
  },
  // Add more car objects as needed
];

const BookingCar = () => {
  const navigation = useNavigation();
  const CarItem = ({car}) => (
    <View style={styles.carCard}>
      <View style={styles.feature}>
        <Text style={styles.moreText}>Featured</Text>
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
            source={AppImage.Auto}
            style={{width: 26, height: 24, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>{car.transmission}</Text>
        </View>
        <View style={styles.featureContainer}>
          <Image
            source={AppImage.Seat}
            style={{width: 17, height: 23, resizeMode: 'contain'}}
          />
          <Text style={styles.featureIcontext}>{car.seats} s</Text>
        </View>
      </View>
      {/* <Text style={styles.carPrice}>{car.price}</Text> */}

      <TouchableOpacity
        style={styles.enquireButton}
        onPress={() => navigation.navigate('QuotationRequest')}>
        <Text style={styles.enquireText}>PAY NOW AED 75</Text>
        <Image
          source={AppImage.threerightarrow}
          style={{
            width: 24,
            height: 12,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
        <Image
          source={AppImage.rightarrowwhiteback}
          style={{
            width: 30,
            height: 20,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.enquireButton}
        onPress={() => navigation.navigate('QuotationRequest')}>
        <Text style={styles.enquireText}>PAY LATER AED 79</Text>
        <Image
          source={AppImage.threerightarrow}
          style={{
            width: 24,
            height: 12,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
        <Image
          source={AppImage.rightarrowwhiteback}
          style={{
            width: 30,
            height: 20,
            resizeMode: 'contain',
            marginLeft: 20,
          }}></Image>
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
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>

      <FlatList
        // horizontal
        data={cars}
        renderItem={({item}) => <CarItem car={item} />}
        keyExtractor={item => item.id}
        style={styles.flatList}
        showsHorizontalScrollIndicator={false}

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
        <TouchableOpacity style={styles.modalContainer} onPress={closeModaltwo}>
          <View style={styles.carCardtwo}>
           
           
          <View style={{flexDirection: 'row', alignItems: 'center',justifyContent:"space-between"}}>
            <Text style={styles.carName}>Car Features</Text>
            
              
              <Image source={AppImage.close} style={{width:21,height:20,resizeMode:"contain"}}/>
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
                <Text style={styles.featureIcontext}>kkkk</Text>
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
                <Text style={[styles.featureIcontext]}>Petrol</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Ac}
                  style={{width: 26, height: 24, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>AC</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.Seat}
                  style={{width: 17, height: 23, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>,,s</Text>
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
                <Text style={styles.featureIcontext}>kk</Text>
              </View>
              <View style={styles.featureContainer}>
                <Image
                  source={AppImage.bluetooth}
                  style={{width: 17, height: 23, resizeMode: 'contain'}}
                />
                <Text style={styles.featureIcontext}>,,s</Text>
              </View>
            </View>
            {/* <Text style={styles.carPrice}>{car.price}</Text> */}
            <Text style={styles.featureIcontext}>4Doors</Text>

            <Text style={styles.featureIcontext}>4Doors</Text>

          </View>
        </TouchableOpacity>
      </Modal>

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
        <TouchableOpacity onPress={() => navigation.navigate('Filter')}>
          <Image
            source={AppImage.sort}
            style={{width: 23, height: 16, resizeMode: 'contain'}}
          />
        </TouchableOpacity>
      </View>
      <BottomTab isSelectedTitle={'Home'} />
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
    marginBottom: 120,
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
    marginBottom: 10,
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
});

export default BookingCar;
