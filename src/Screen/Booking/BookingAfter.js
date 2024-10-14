// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Modal,
// } from 'react-native';
// import AppImage from '../../Constant/AppImage';
// import AppColors from '../../Constant/AppColors';
// import AppFonts from '../../Constant/AppFonts';

// import {useNavigation} from '@react-navigation/native';
// import BottomTab from '../../Components/BottomTab';
// import DropList from '../Address/DropList';

// const BookingCar = ({route}) => {
//   const { paymentMethod } = route.params;
//   const navigation = useNavigation();
//   const CarItem = ({car}) => (
//     <View style={styles.carCard}>
//       <View style={styles.feature}>
//         <Text style={styles.moreText}>Featured</Text>
//       </View>
//       <Text style={styles.carName}>{car.name}</Text>
//       <View style={{flexDirection: 'row', alignItems: 'center'}}>
//         <Text
//           style={{
//             color: '#212529',
//             fontSize: 12,
//             fontFamily: AppFonts.MontserratMedium,
//             paddingRight: 10,
//           }}>
//           Economy Cars
//         </Text>
//         <Text
//           style={{
//             color: '#212529',
//             fontSize: 12,
//             fontFamily: AppFonts.MontserratMedium,
//             borderLeftColor: '#E7E7E9',
//             borderLeftWidth: 1,
//             paddingLeft: 10,
//           }}>
//           Group B
//         </Text>
//       </View>
//       <Image source={car.image} style={styles.carImage} />

//       <View style={styles.carInfo}>
//         <View style={styles.featureContainer}>
//           <Image
//             source={AppImage.Suitecase}
//             style={{width: 34, height: 24, resizeMode: 'contain'}}
//           />
//           <Text style={[styles.featureIcontext]}>
//             {car.ac ? '2 Suitcases' : 'No AC'}
//           </Text>
//         </View>
//         <View style={styles.featureContainer}>
//           <Image
//             source={AppImage.Auto}
//             style={{width: 26, height: 24, resizeMode: 'contain'}}
//           />
//           <Text style={styles.featureIcontext}>{car.transmission}</Text>
//         </View>
//         <View style={styles.featureContainer}>
//           <Image
//             source={AppImage.Door}
//             style={{width: 17, height: 23, resizeMode: 'contain'}}
//           />
//           <Text style={styles.featureIcontext}>4Doors</Text>
//         </View>
//       </View>
//       <View style={styles.carInfo}>
//         <View style={styles.featureContainer}>
//           <Image
//             source={AppImage.petrol}
//             style={{width: 34, height: 24, resizeMode: 'contain'}}
//           />
//           <Text style={[styles.featureIcontext]}>
//             {car.ac ? 'Petrol' : 'No AC'}
//           </Text>
//         </View>
//         <View style={styles.featureContainer}>
//           <Image
//             source={AppImage.Auto}
//             style={{width: 26, height: 24, resizeMode: 'contain'}}
//           />
//           <Text style={styles.featureIcontext}>{car.transmission}</Text>
//         </View>
//         <View style={styles.featureContainer}>
//           <Image
//             source={AppImage.Seat}
//             style={{width: 17, height: 23, resizeMode: 'contain'}}
//           />
//           <Text style={styles.featureIcontext}>{car.seats} s</Text>
//         </View>
//       </View>
//       {/* <Text style={styles.carPrice}>{car.price}</Text> */}

//       <TouchableOpacity
//         style={styles.enquireButton}
//         onPress={() => navigation.navigate('QuotationRequest')}>
//         <Text style={styles.enquireText}>PAY NOW AED 75</Text>
//         <Image
//           source={AppImage.threerightarrow}
//           style={{
//             width: 24,
//             height: 12,
//             resizeMode: 'contain',
//             marginLeft: 20,
//           }}></Image>
//         <Image
//           source={AppImage.rightarrowwhiteback}
//           style={{
//             width: 30,
//             height: 20,
//             resizeMode: 'contain',
//             marginLeft: 20,
//           }}></Image>
//       </TouchableOpacity>
//       <TouchableOpacity
//         style={styles.enquireButton}
//         onPress={() => navigation.navigate('QuotationRequest')}>
//         <Text style={styles.enquireText}>PAY LATER AED 79</Text>
//         <Image
//           source={AppImage.threerightarrow}
//           style={{
//             width: 24,
//             height: 12,
//             resizeMode: 'contain',
//             marginLeft: 20,
//           }}></Image>
//         <Image
//           source={AppImage.rightarrowwhiteback}
//           style={{
//             width: 30,
//             height: 20,
//             resizeMode: 'contain',
//             marginLeft: 20,
//           }}></Image>
//       </TouchableOpacity>
//       <TouchableOpacity style={styles.more} onPress={openModaltwo}>
//         <Text style={styles.enquireText}>More Details </Text>
//         <Image
//           source={AppImage.Plus}
//           style={{width: 6, height: 6, resizeMode: 'contain'}}
//         />
//       </TouchableOpacity>
//     </View>
//   );
//   const sortOptions = [
//     {id: '1', label: 'Price - high to low'},
//     {id: '2', label: 'Price - low to high'},
//   ];

//   const [isModalVisible, setModalVisible] = useState(false);

//   const openModal = () => {
//     setModalVisible(true);
//   };

//   const closeModal = () => {
//     setModalVisible(false);
//   };
//   const extraOptions = [
//     {
//       id: '1',
//       label: 'Collision Damage Waiver (CDW) ',
//       price: 'AED 25',
//       checked: true,
//       img: AppImage.CollisionDamage,
//     },
//     {
//       id: '2',
//       label: 'Super Collision Damage Waiver ',
//       price: 'AED 25',
//       checked: false,
//       img: AppImage.scdw,
//     },
//     {
//       id: '3',
//       label: 'Navigation System ',
//       price: 'AED 25',
//       checked: false,
//       img: AppImage.gps,
//     },

//     {
//       id: '5',
//       label: 'Baby Seat',
//       price: 'AED 25',
//       checked: false,
//       img: AppImage.baby_seat,
//     },
//     {
//       id: '6',
//       label: 'Personal Accident Insurance (PAI)',
//       price: 'AED 25',
//       checked: false,
//       img: AppImage.pai,
//     },
//     {
//       id: '7',
//       label: 'Additional Driver',
//       price: 'AED 25',
//       checked: false,
//       img: AppImage.driverr,
//     },
//   ];
//   const [extras, setExtras] = useState(extraOptions);

//   const toggleCheckbox = id => {
//     const updatedExtras = extras.map(extra =>
//       extra.id === id ? {...extra, checked: !extra.checked} : extra,
//     );
//     setExtras(updatedExtras);
//   };

//   const [dropdownVisible, setDropdownVisible] = useState(null); // Track open dropdown by item id
//   const [selectedValues, setSelectedValues] = useState({}); // Store selected values for each item

//   const dropdownOptions = ['1', '2', '3', '4']; // Example dropdown options

//   // Handle dropdown selection
//   const handleDropdownSelect = (itemId, value) => {
//     setSelectedValues(prevSelectedValues => ({
//       ...prevSelectedValues,
//       [itemId]: value, // Store the selected value for this specific item
//     }));
//     setDropdownVisible(null); // Close dropdown after selection
//   };
//   const [babySeatCount, setBabySeatCount] = useState(1);
//   const [additionalDriverCount, setAdditionalDriverCount] = useState(1);
  
//   const renderExtra = ({item}) => {
//     const isDropdownVisible = dropdownVisible === item.id; // Check if this item's dropdown is open
//     const selectedValue = selectedValues[item.id] || '1';
  
//     // Check if the item is "Baby Seat" or "Additional Driver"
//     const isBabySeat = item.label === 'Baby Seat';
//     const isAdditionalDriver = item.label === 'Additional Driver';
  
//     return (
//       <View style={[styles.optionRow ,{borderBottomWidth: item.id == 7 ? 0:1}]}>
//         <View style={{width: '12%'}}>
//           <TouchableOpacity
//             style={styles.checkbox}
//             onPress={() => toggleCheckbox(item.id)}>
//             {item.checked && (
//               <Image source={AppImage.checkTick} style={styles.checkIcon} />
//             )}
//           </TouchableOpacity>
//         </View>
  
//         <Image
//           source={item.img}
//           style={{width: 32, height: 32, resizeMode: 'contain'}}
//         />
  
//         <View style={styles.optionDetails}>
//           <View style={{width: '35%', marginLeft: 10}}>
//             <Text style={styles.optionLabel}>{item.label}</Text>
//             <Text
//               style={{
//                 color: '#349FD8',
//                 fontSize: 10,
//                 fontFamily: AppFonts.RubikSemiBold,
//                 marginTop: -3,
//               }}>
//               more
//             </Text>
//           </View>
  
//           {/* Render counter for Baby Seat and Additional Driver */}
//           {(isBabySeat || isAdditionalDriver) ? (
//             <View 

//             style={styles.dropdownButton}
            
//             >
             
//               <TouchableOpacity
//                 style={styles.counterButton}
//                 onPress={() => {
//                   if (isBabySeat && babySeatCount > 1) {
//                     setBabySeatCount(babySeatCount - 1);
//                   }
//                   if (isAdditionalDriver && additionalDriverCount > 1) {
//                     setAdditionalDriverCount(additionalDriverCount - 1);
//                   }
//                 }}>
//                 <Text style={styles.counterButtonText}>-</Text>
//               </TouchableOpacity>
//               <Text style={styles.counterButtonText}>
//                 {isBabySeat ? babySeatCount : additionalDriverCount}
//               </Text>
//               <TouchableOpacity
//                 style={styles.counterButton}
//                 onPress={() => {
//                   if (isBabySeat) {
//                     setBabySeatCount(babySeatCount + 1);
//                   }
//                   if (isAdditionalDriver) {
//                     setAdditionalDriverCount(additionalDriverCount + 1);
//                   }
//                 }}>
//                 <Text style={styles.counterButtonText}>+</Text>
//               </TouchableOpacity>
//             </View>
//           ) : (
//             // Regular dropdown for other items
//             // <TouchableOpacity
//             //   style={styles.dropdownButton}
//             //   onPress={() =>
//             //     setDropdownVisible(isDropdownVisible ? null : item.id)
//             //   }>
//             //   <Text
//             //     style={{
//             //       color: 'white',
//             //       fontFamily: AppFonts.MontserratMedium,
//             //       fontSize: 10,
//             //     }}>
//             //     {selectedValue}
//             //   </Text>
//             //   <Image
//             //     source={AppImage.DropWhite}
//             //     style={{width: 12, height: 12, resizeMode: 'contain'}}
//             //   />
//             // </TouchableOpacity>
//             null
//           )}
  
//           <View>
//             <Text style={styles.optionPrice}>{item.price}</Text>
//             <Text
//               style={{
//                 color: '#349FD8',
//                 fontSize: 9.5,
//                 fontFamily: AppFonts.RubikMedium,
//                 marginTop: -3,
//               }}>
//               Calculations
//             </Text>
//             <Text
//               style={{
//                 color: AppColors.Tab,
//                 fontSize: 5.6,
//                 fontFamily: AppFonts.RubikMedium,
//                 marginTop: -3,
//               }}>
//               (Per item per rental)
//             </Text>
//           </View>
//         </View>
  
//         {isDropdownVisible && !isBabySeat && !isAdditionalDriver && (
//           <View style={styles.dropdown}>
//             {dropdownOptions.map(option => (
//               <TouchableOpacity
//                 key={option}
//                 style={styles.dropdownItem}
//                 onPress={() => handleDropdownSelect(item.id, option)}>
//                 <Text>{option}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         )}
//       </View>
//     );
//   };
//   // const faqData = [
//   //   {
//   //     id: 1,
//   //     question: 'Address',
//   //     answer: 'Age: Renters must be 21 years old for the rental of cars...',
//   //   },
//   //   {
//   //     id: 2,
//   //     question: 'Personal Information',
//   //     answer: 'The minimum rental period is...',
//   //   },
//   //   {
//   //     id: 3,
//   //     question: 'Your Billing Information',
//   //     answer: 'Yes, all cars are provided with a full tank...',
//   //   },
//   //   {
//   //     id: 4,
//   //     question: 'Special Requests',
//   //     answer: 'In the case of an accident...',
//   //   },
//   // ];
//   return (
//     <View style={styles.container}>
//       <View style={styles.headerContainer}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Image source={AppImage.back} style={styles.icon} />
//         </TouchableOpacity>

//         <Image source={AppImage.autostradlogo} style={styles.iconn} />
//         <Image source={AppImage.homemessage} style={styles.iconm} />
//       </View>
//       {/* <ScrollView style={{}}> */}
//       <ScrollView contentContainerStyle={{}}>

//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>WOW! Great Choice of Car</Text>
//           <Image source={AppImage.Greatchoice} style={styles.headerImage} />


//           <Text>hhhhh</Text>
//     <DropList/>
//           <Text style={styles.headerSubtitle}>
//             Optional extras (Subject to availability)
//           </Text>
//         </View>

//         {/* Extra options */}
//         <View
//           style={{
//             backgroundColor: 'white',
//             margin: 20,
//             marginTop: 0,
//             borderRadius: 10,
//           }}>
//           <View
//             style={{
//               backgroundColor: '#1F366C',
//               height: 40,

//               width: '100%',
//               borderBottomWidth: 1,
//               borderBottomColor: '#E7E7E9',
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'space-around',
//               borderTopLeftRadius: 10,
//               borderTopRightRadius: 10,
//             }}>
//             <View style={{width: '6%'}}>
//               <Text
//                 style={{
//                   color: 'white',
//                   fontSize: 10,
//                   fontFamily: AppFonts.RubikMedium,
//                 }}>
//                 Add
//               </Text>
//             </View>

//             <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
//             <Text
//               style={{
//                 color: 'white',
//                 fontSize: 10,
//                 fontFamily: AppFonts.RubikMedium,
//                 width: '20%',
//               }}>
//               Item
//             </Text>
//             <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
//             <Text
//               style={{
//                 color: 'white',
//                 fontSize: 10,
//                 fontFamily: AppFonts.RubikMedium,
//                 width: '15%',
//               }}>
//               Quantity
//             </Text>
//             <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
//             <Text
//               style={{
//                 color: 'white',
//                 fontSize: 10,
//                 fontFamily: AppFonts.RubikMedium,
//               }}>
//               Price
//             </Text>
//           </View>
//           <View style={styles.extrasContainer}>
//             <FlatList
//               data={extras}
//               renderItem={renderExtra}
//               keyExtractor={item => item.id}
//             />
//           </View>
//         </View>
//         {/* Price Summary */}
//         <View style={styles.priceSummary}>
//           <View style={{flexDirection: 'row'}}>
//             <Image
//               source={AppImage.Carlistingcar}
//               style={{width: 88, height: 57, marginRight: 20}}
//             />

//             <View>
//               <Text
//                 style={{
//                   color: '#212529',
//                   fontSize: 12,
//                   fontFamily: AppFonts.RubikSemiBold,
//                 }}>
//                 Your Vehicle
//               </Text>
//               <Text
//                 style={{
//                   color: '#212529',
//                   fontSize: 12,
//                   fontFamily: AppFonts.RubikMedium,
//                 }}>
//                 Mitsubishi Attrage,
//               </Text>
//               <Text
//                 style={{
//                   color: '#212529',
//                   fontSize: 12,
//                   fontFamily: AppFonts.RubikMedium,
//                 }}>
//                 Economy Cars, Automatic, Petrol
//               </Text>
//             </View>
//           </View>
//           <View style={styles.priceDetails}>

//           <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 borderColor:"#E7E7E9",
//                 borderBottomWidth:1
//               }}>
//               <Text style={styles.priceDetailItem}>Payment Method:  {paymentMethod}</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 borderColor:"#E7E7E9",
//                 borderBottomWidth:1
//               }}>
//               <Text style={styles.priceDetailItem}>Included in the rates</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>Car rate</Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>Inter emirates charges</Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>
//                 Super Collision Damage Waiver
//               </Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>
//                 Collision Damage Waiver (CDW)
//               </Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>

//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>
//                 Collision Damage Waiver (CDW)
//               </Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>Navigation System</Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>VMD Charges</Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text style={styles.priceDetailItem}>VAT</Text>
//               <Text style={styles.priceDetailItem}>AED 15</Text>
//             </View>

//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//               }}>
//               <Text
//                 style={[
//                   styles.priceDetailItem,
//                   {fontFamily: AppFonts.RubikSemiBold},
//                 ]}>
//                 Total
//               </Text>
//               <Text
//                 style={[
//                   styles.priceDetailItem,
//                   {fontFamily: AppFonts.RubikSemiBold},
//                 ]}>
//                 AED 165.45
//               </Text>
//             </View>
            
//            </View>
           
//         </View>
//         <View style={{ padding: 20 ,backgroundColor:'red'}}>
//     <Text>hhhhhhhhhhhhhhhhhhhhh</Text>
//   </View>
  
//         <TouchableOpacity
//           style={styles.enquireButton}
//           onPress={() => navigation.navigate('Address')}>
//           <Text style={styles.enquireText}>Review and book</Text>
//           <Image
//             source={AppImage.threerightarrow}
//             style={{
//               width: 24,
//               height: 12,
//               resizeMode: 'contain',
//               marginLeft: 20,
//             }}></Image>
//           <Image
//             source={AppImage.rightarrowwhiteback}
//             style={{
//               width: 30,
//               height: 20,
//               resizeMode: 'contain',
//               marginLeft: 20,
//             }}></Image>
//         </TouchableOpacity>
//         <View style={{marginBottom:130}}></View>
        
//       </ScrollView>
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={isModalVisible}
//         onRequestClose={closeModal}>
//         <TouchableOpacity
//           style={[styles.modalContainertwo]}
//           onPress={closeModal}>
//           <View
//             style={{
//               backgroundColor: '#fff',

//               marginHorizontal: 5,

//               shadowColor: '#000',
//               shadowOpacity: 0.1,
//               shadowOffset: {width: 0, height: 2},
//               shadowRadius: 8,
//               elevation: 5,
//               borderRadius: 10,
//             }}>
//             <View
//               style={{
//                 borderBottomWidth: 1,
//                 borderBottomColor: '#E7E7E9',
//               }}>
//               <View
//                 style={{
//                   padding: 10,
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                 }}>
//                 <Text style={styles.carName}>Your Plan</Text>

//                 <Image
//                   source={AppImage.closee}
//                   style={{width: 21, height: 20, resizeMode: 'contain'}}
//                 />
//               </View>
//             </View>
//             {/* <Image source={e} style={styles.carImage} /> */}
//             <View
//               style={{
//                 borderBottomWidth: 1,
//                 borderBottomColor: '#E7E7E9',
//                 marginHorizontal: 20,
//                 paddingVertical: 10,
//               }}>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratMedium,
//                   color: '#212529',
//                   fontSize: 14,
//                 }}>
//                 Plan for 1 Days
//               </Text>
//             </View>

//             <View
//               style={{
//                 borderBottomWidth: 1,
//                 borderBottomColor: '#E7E7E9',
//                 marginHorizontal: 20,
//                 paddingVertical: 5,
//               }}>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratSemiBold,
//                   color: '#212529',
//                   fontSize: 14,
//                 }}>
//                 Pick Up Location 
//               </Text>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratMedium,
//                   color: '#212529',
//                   fontSize: 12,
//                   marginTop: 2,
//                 }}>
//                 Dubai South
//               </Text>
//             </View>
//             <View
//               style={{
//                 borderBottomWidth: 1,
//                 borderBottomColor: '#E7E7E9',
//                 marginHorizontal: 20,
//                 paddingVertical: 5,
//               }}>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratSemiBold,
//                   color: '#212529',
//                   fontSize: 14,
//                 }}>
//                 Pick Up Location Time
//               </Text>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratMedium,
//                   color: '#212529',
//                   fontSize: 12,
//                   marginTop: 2,
//                 }}>
//                 Fri, 13 Jan, 2024 at 11:00
//               </Text>
//             </View>
//             <View
//               style={{
//                 borderBottomWidth: 1,
//                 borderBottomColor: '#E7E7E9',
//                 marginHorizontal: 20,
//                 paddingVertical: 5,
//               }}>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratSemiBold,
//                   color: '#212529',
//                   fontSize: 14,
//                 }}>
//                 Return Location
//               </Text>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratMedium,
//                   color: '#212529',
//                   fontSize: 12,
//                   marginTop: 2,
//                 }}>
//                 Abu Dhabi International Airport - Meet & Greet
//               </Text>
//             </View>

//             <View
//               style={{
//                 borderBottomWidth: 1,
//                 borderBottomColor: '#E7E7E9',
//                 marginHorizontal: 20,
//                 paddingVertical: 10,
//               }}>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratSemiBold,
//                   color: '#212529',
//                   fontSize: 14,
//                 }}>
//                 Return Time
//               </Text>
//               <Text
//                 style={{
//                   fontFamily: AppFonts.MontserratMedium,
//                   color: '#212529',
//                   fontSize: 12,
//                   marginTop: 2,
//                 }}>
//                 Fri, 14 Jan, 2024 at 11:00
//               </Text>
//             </View>

//             {/* <TouchableOpacity
//               onPress={openModal}
//               activeOpacity={1}
//               style={{
//                 backgroundColor: AppColors.lightblue,
//                 height: 40,

//                 width: '100%',

//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 borderBottomLeftRadius: 10,
//                 borderBottomRightRadius: 10,
//               }}>
//               <Text style={[styles.moreText, {fontSize: 14}]}>
//                 View Summary
//               </Text>
//             </TouchableOpacity> */}
//           </View>
//         </TouchableOpacity>
//       </Modal>
//       <TouchableOpacity
//         onPress={openModal}
//         activeOpacity={1}
//         style={{
//           backgroundColor: AppColors.lightblue,
//           height: 30,
//           position: 'absolute',
//           bottom: 90,
//           width: '70%',
//           borderBottomWidth: 1,
//           borderBottomColor: '#E7E7E9',
//           borderRadius: 20,
//           alignItems: 'center',
//           justifyContent: 'center',
//           alignSelf: 'center',
//         }}>
//         <Text style={[styles.moreText, {fontSize: 14}]}> View Plan Summary </Text>
//       </TouchableOpacity>

//       <BottomTab  />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#E7E7E9',
//   },
//   flatList: {
//     paddingHorizontal: 20,
//     marginBottom: 120,
//   },
//   carCard: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 10,
//     marginHorizontal: 5,

//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: {width: 0, height: 2},
//     shadowRadius: 8,
//     elevation: 5,
//     marginBottom: 10,
//     alignItems: 'center',
//     // marginVertical:10
//   },
//   carCardtwo: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 10,
//     marginHorizontal: 5,

//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: {width: 0, height: 2},
//     shadowRadius: 8,
//     elevation: 5,
//     marginBottom: 10,
//   },
//   carImage: {
//     width: 250,
//     height: 130,
//     resizeMode: 'contain',
//   },
//   carName: {
//     fontSize: 16,
//     fontFamily: AppFonts.RubikSemiBold,

//     color: AppColors.Tab,
//     textAlign: 'center',
//   },
//   carPrice: {
//     fontSize: 10,
//     color: AppColors.Tab,
//     fontFamily: AppFonts.RubikMedium,
//     marginTop: 5,
//     textAlign: 'center',
//   },
//   carInfo: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 10,
//     alignSelf: 'center',
//   },
//   featureContainer: {
//     alignItems: 'center',
//     paddingHorizontal: 10,
//     width: '26%',
//   },
//   featureIcon: {
//     width: 30,
//     height: 30,
//     marginBottom: 5,
//   },
//   enquireButton: {
//     backgroundColor: '#1F366C',
//     height: 30,
//     borderRadius: 50,

//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     paddingHorizontal: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: '70%',
//     alignSelf: 'center',
//   },
//   enquireText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 12,
//     fontFamily: AppFonts.RubikMedium,
//   },
//   more: {
//     backgroundColor: '#349FD8',
//     borderRadius: 50,
//     marginTop: 10,
//     height: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '80%',
//     flexDirection: 'row',
//     alignSelf: 'center',
//     marginBottom: 120,
//   },
//   feature: {
//     backgroundColor: '#349FD8',
//     borderBottomRightRadius: 50,
//     borderBottomLeftRadius: 50,
//     marginTop: -10,
//     height: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '80%',
//   },
//   moreText: {
//     color: AppColors.white,
//     textAlign: 'center',
//     fontSize: 10,
//     fontFamily: AppFonts.RubikMedium,
//   },
//   featureIcontext: {
//     color: AppColors.Tab,
//     textAlign: 'center',
//     fontSize: 10,
//     fontFamily: AppFonts.RubikMedium,
//   },
//   headerContainer: {
//     flexDirection: 'row',

//     alignItems: 'center',
//     marginBottom: 20,
//     justifyContent: 'space-between',
//     height: 56,
//     paddingHorizontal: 20,
//   },
//   icon: {
//     width: 17,
//     height: 15,
//     resizeMode: 'contain',
//   },
//   iconm: {
//     width: 24,
//     height: 24,
//     resizeMode: 'contain',
//   },
//   headerText: {
//     fontSize: 14,
//     fontFamily: AppFonts.RubikMedium,
//     textAlign: 'center',
//     marginVertical: 5,
//     color: AppColors.blue,
//   },
//   iconn: {
//     width: 200,
//     height: 50,
//     resizeMode: 'contain',
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   },
//   modalContent: {
//     backgroundColor: 'white',

//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//   },
//   modalContainertwo: {
//     flex: 1,
//     justifyContent: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     padding: 20,
//   },
//   modalContentwo: {
//     backgroundColor: 'white',

//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//     padding: 20,
//   },
//   headerText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     textAlign: 'center',
//   },
//   option: {
//     paddingVertical: 5,
//   },
//   optionText: {
//     color: '#212529',
//     fontFamily: AppFonts.RubikSemiBold,
//     fontSize: 12,
//     paddingHorizontal: 20,
//     paddingVertical: 5,
//   },
//   closeButton: {
//     backgroundColor: 'white',
//     padding: 15,
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//     alignItems: 'center',
//   },
//   closeButtonText: {
//     fontSize: 16,
//     color: 'blue',
//   },
//   openButton: {
//     backgroundColor: 'blue',
//     padding: 10,
//     borderRadius: 5,
//   },
//   openButtonText: {
//     color: 'white',
//     fontSize: 16,
//   },
//   headerTextt: {
//     color: '#212529',
//     fontFamily: AppFonts.RubikSemiBold,
//     fontSize: 14,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//     paddingTop: 20,
//     paddingLeft: 20,
//     paddingBottom: 20,
//   },
//   keyFeatureItem: {
//     marginHorizontal: 10,
//   },
//   keyFeatureText: {
//     color: '#212529',
//     fontFamily: AppFonts.RubikMedium,
//     fontSize: 12,
//     lineHeight: 16,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   headerImage: {
//     width: 176,
//     height: 183,
//   },
//   headerTitle: {
//     fontSize: 14,
//     fontFamily: AppFonts.RubikBold,
//     color: '#1B3D6B',
//   },
//   headerSubtitle: {
//     backgroundColor: '#1B3D6B',
//     padding: 7,
//     borderRadius: 20,
//     width: '90%',
//     textAlign: 'center',
//     fontSize: 12,
//     fontFamily: AppFonts.MontserratSemiBold,
//     color: '#FFFFFF',
//   },
//   extrasContainer: {
//     // backgroundColor: '#F8F8F8',
//     padding: 10,
//     borderRadius: 8,
   
//   },
//   optionRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E0E0E0',
//   },
//   checkbox: {
//     width: 20,
//     height: 20,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   checkIcon: {
//     width: 15,
//     height: 15,
//   },
//   optionDetails: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     flex: 1,
//   },
//   optionLabel: {
//     fontSize: 10,
//     color: '#212529',
//     fontFamily: AppFonts.RubikSemiBold,
//   },
//   optionPrice: {
//     fontSize: 12,
//     color: '#212529',
//     fontFamily: AppFonts.RubikSemiBold,
//   },
//   priceSummary: {
//     backgroundColor: '#FFF',
//     padding: 15,
//     borderRadius: 8,
//     elevation: 3,
//     margin: 20,
//     marginTop: 0,
//     marginBottom: 40,
//   },
//   priceSummaryTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   carImage: {
//     marginVertical: 10,
//   },
//   priceDetails: {
//     marginTop: 10,
//   },
//   priceDetailItem: {
//     fontSize: 12,
//     marginBottom: 5,
//     color: '#000000',
//     fontFamily: AppFonts.RubikMedium,
//   },
//   totalAmount: {
//     fontSize: 12,
//     fontFamily: AppFonts.RubikBold,
//     marginTop: 10,
//     color: '#000',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   reviewButton: {
//     backgroundColor: '#007BFF',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 25,
//     flex: 1,
//     marginRight: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   reviewButtonText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   summaryButton: {
//     backgroundColor: '#5cb85c',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 25,
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   summaryButtonText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   dropdownButton: {
//     width: 45,
//     backgroundColor: '#1F366C',
//     borderWidth: 1,
//     borderRadius: 5,
//     height: 25,
//     borderRadius: 20,
//     alignItems: 'center',
//     flexDirection: 'row',
//     paddingHorizontal: 8,
//     justifyContent: 'space-between',
//   },
//   dropdown: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     marginTop: 5,
//     borderRadius: 5,
//     position: 'absolute',
//     zIndex: 1000,
//     right: 30,
//     top: 40,
//     width: '30%',
//   },
//   dropdownItem: {
//     padding: 10,
//     backgroundColor: '#f9f9f9',
//   },
//   counterButtonText:{
//     color:"white",
//     fontFamily:AppFonts.RubikMedium,
//     fontSize:10
//   }

// });

// export default BookingCar;



//real code
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Dimensions,
  Button,
} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppColors from '../../Constant/AppColors';
import AppFonts from '../../Constant/AppFonts';

import {useNavigation} from '@react-navigation/native';
import BottomTab from '../../Components/BottomTab';
import DropList from '../Address/DropList';
import AsyncStorage from '@react-native-async-storage/async-storage';
const {width,height}=Dimensions?.get('window')

const BookingCar = ({route}) => {
  
   
  const toggleTermsAccepted = () => setTermsAccepted(!termsAccepted);
  const toggleAgeAccepted = () => setAgeAccepted(!ageAccepted);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [ageAccepted, setAgeAccepted] = useState(false);
  const { paymentMethod } = route.params;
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

  const [isModalVisible,setisModalVisible] = useState(false);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const extraOptions = [
    {
      id: '1',
      label: 'Collision Damage Waiver (CDW) ',
      price: 'AED 25',
      checked: true,
      img: AppImage.CollisionDamage,
    },
    {
      id: '2',
      label: 'Super Collision Damage Waiver ',
      price: 'AED 25',
      checked: false,
      img: AppImage.scdw,
    },
    {
      id: '3',
      label: 'Navigation System ',
      price: 'AED 25',
      checked: false,
      img: AppImage.gps,
    },

    {
      id: '5',
      label: 'Baby Seat',
      price: 'AED 25',
      checked: false,
      img: AppImage.baby_seat,
    },
    {
      id: '6',
      label: 'Personal Accident Insurance (PAI)',
      price: 'AED 25',
      checked: false,
      img: AppImage.pai,
    },
    {
      id: '7',
      label: 'Additional Driver',
      price: 'AED 25',
      checked: false,
      img: AppImage.driverr,
    },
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
  const [modalVisible, setModalVisible] = useState(false);
  const [extras, setExtras] = useState(extraOptions);
  const [isExpanded, setIsExpanded] = useState(false); // State to toggle visibility
  const [isEditVisible, setIsEditVisible] = useState();
  const [selectedCard, setSelectedCard] = useState(null); // Track the selected card
  
  // const [modalVisible, setModalVisible] = useState(false); // For modal visibility


    const getUserData = async () => {
      try {
         const UserData = await AsyncStorage.getItem('isLogin');
   console.log('abbb=====',UserData)
  //  if (UserData){
  //   Alert.alert('loggedin')
  //  }
  //  else{
  //   Alert.alert('not loggedin')
  //  }
  //     }
  //   catch{
  
  //   }
  if (UserData) {
    // setModalMessage('You are logged in.');
    setModalVisible(true); // Open modal instead of alert
  } else {
    // setModalMessage('You are not logged in.');
    setModalVisible(false); // Open modal instead of alert
  }
  } catch (error) {
  console.log(error);
  }
     }
  
  const handleCardPress = (itemId) => {
    setSelectedCard(itemId); // Set the selected card by ID
  };
  
  const toggleDetails = () => {
    setIsExpanded(!isExpanded);
    
  };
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
  const toggleCheckbox = id => {
    const updatedExtras = extras.map(extra =>
      extra.id === id ? {...extra, checked: !extra.checked} : extra,
    );
    setExtras(updatedExtras);
  };

  const [dropdownVisible, setDropdownVisible] = useState(null); // Track open dropdown by item id
  const [selectedValues, setSelectedValues] = useState({}); // Store selected values for each item

  const dropdownOptions = ['1', '2', '3', '4']; // Example dropdown options

  // Handle dropdown selection
  const handleDropdownSelect = (itemId, value) => {
    setSelectedValues(prevSelectedValues => ({
      ...prevSelectedValues,
      [itemId]: value, // Store the selected value for this specific item
    }));
    setDropdownVisible(null); // Close dropdown after selection
  };
  const [babySeatCount, setBabySeatCount] = useState(1);
  const [additionalDriverCount, setAdditionalDriverCount] = useState(1);
  
  const renderExtra = ({item}) => {
    const isDropdownVisible = dropdownVisible === item.id; // Check if this item's dropdown is open
    const selectedValue = selectedValues[item.id] || '1';
  
    // Check if the item is "Baby Seat" or "Additional Driver"
    const isBabySeat = item.label === 'Baby Seat';
    const isAdditionalDriver = item.label === 'Additional Driver';
   
  // Function to toggle visibility and caret icon
 
  // const toggleAdditionalData = () => {
  //   setIsVisible(!isVisible);
  // };
  
  
 
 
 
    return (
      
      <View style={[styles.optionRow ,{borderBottomWidth: item.id == 7 ? 0:1}]}>
        <View style={{width: '12%'}}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => toggleCheckbox(item.id)}>
            {item.checked && (
              <Image source={AppImage.checkTick} style={styles.checkIcon} />
            )}
          </TouchableOpacity>
        </View>
  
        <Image
          source={item.img}
          style={{width: 32, height: 32, resizeMode: 'contain'}}
        />
  
        <View style={styles.optionDetails}>
          <View style={{width: '35%', marginLeft: 10}}>
            <Text style={styles.optionLabel}>{item.label}</Text>
            <Text
              style={{
                color: '#349FD8',
                fontSize: 10,
                fontFamily: AppFonts.RubikSemiBold,
                marginTop: -3,
              }}>
              more
            </Text>
          </View>
  
          {/* Render counter for Baby Seat and Additional Driver */}
          {(isBabySeat || isAdditionalDriver) ? (
            <View 

            style={styles.dropdownButton}
            
            >
             
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() => {
                  if (isBabySeat && babySeatCount > 1) {
                    setBabySeatCount(babySeatCount - 1);
                  }
                  if (isAdditionalDriver && additionalDriverCount > 1) {
                    setAdditionalDriverCount(additionalDriverCount - 1);
                  }
                }}>
                <Text style={styles.counterButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.counterButtonText}>
                {isBabySeat ? babySeatCount : additionalDriverCount}
              </Text>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() => {
                  if (isBabySeat) {
                    setBabySeatCount(babySeatCount + 1);
                  }
                  if (isAdditionalDriver) {
                    setAdditionalDriverCount(additionalDriverCount + 1);
                  }
                }}>
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // Regular dropdown for other items
            // <TouchableOpacity
            //   style={styles.dropdownButton}
            //   onPress={() =>
            //     setDropdownVisible(isDropdownVisible ? null : item.id)
            //   }>
            //   <Text
            //     style={{
            //       color: 'white',
            //       fontFamily: AppFonts.MontserratMedium,
            //       fontSize: 10,
            //     }}>
            //     {selectedValue}
            //   </Text>
            //   <Image
            //     source={AppImage.DropWhite}
            //     style={{width: 12, height: 12, resizeMode: 'contain'}}
            //   />
            // </TouchableOpacity>
            null
          )}
  
          <View>
            <Text style={styles.optionPrice}>{item.price}</Text>
            <Text
              style={{
                color: '#349FD8',
                fontSize: 9.5,
                fontFamily: AppFonts.RubikMedium,
                marginTop: -3,
              }}>
              Calculations
            </Text>
            <Text
              style={{
                color: AppColors.Tab,
                fontSize: 5.6,
                fontFamily: AppFonts.RubikMedium,
                marginTop: -3,
              }}>
              (Per item per rental)
            </Text>
          </View>
        </View>
  
        {isDropdownVisible && !isBabySeat && !isAdditionalDriver && (
          <View style={styles.dropdown}>
            {dropdownOptions.map(option => (
              <TouchableOpacity
                key={option}
                style={styles.dropdownItem}
                onPress={() => handleDropdownSelect(item.id, option)}>
                <Text>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };
  
  const handlePayAndConfirm=async()=>{
    // getUserData()
    try {
      const UserData = await AsyncStorage.getItem('isLogin');
console.log('abbb=====',typeof UserData)

if (UserData!="true") {
 setModalVisible(true); // Open modal instead of alert
} else {
 navigation.navigate('PaymentGateway')
}
} catch (error) {
console.log(error);
}
    // navigation.navigate('PaymentGateway')
  }
  return (

<View style={styles.container}>
<Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
          <TouchableOpacity
           onPress={() => setModalVisible(false)}
           style={{alignSelf:'flex-end'}}>
          <Image
        source={AppImage.cross} 
        style={styles.modalImage}
      />
</TouchableOpacity>
      {/* Modal Text */}
      <Text style={styles.modalText}>Hold Up! You're Not Logged In Yet</Text>

      {/* Second Image after the text */}
      <Image
        source={AppImage.auth} 
        style={styles.authImage}
      />
            
           
            <View style={{flexDirection:'row',marginTop:15}}>
            
            <TouchableOpacity  style={styles.signUpButton}
             onPress={() => navigation.navigate('Register')}
            
            
             >
              <View style={styles.signUpButtonContent}>
                <Text style={styles.signUpButtonText}>Sign Up</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}
            
             >
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Log In</Text>
              </View>
            </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
<View style={styles.headerContainer}>
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <Image source={AppImage.back} style={styles.icon} />
  </TouchableOpacity>

  <Image source={AppImage.autostradlogo} style={styles.iconn} />
  <Image source={AppImage.homemessage} style={styles.iconm} />
</View>
{/* <ScrollView style={{}}> */}
<ScrollView contentContainerStyle={{ paddingBottom: 20, flexGrow: 1 }}>

  <View style={styles.header}>
    <Text style={styles.headerTitle}>WOW! Great Choice of Car</Text>

    <Image source={AppImage.Greatchoice} style={styles.headerImage} />
    {/* <DropList/> */}


    <Text style={styles.headerSubtitle}>

      Optional extras (Subject to availability)
    </Text>
  </View>

        {/* Extra options */}
        <View
          style={{
            backgroundColor: 'white',
            marginLeft: 20,
            marginRight: 20,
            marginTop: -10,
            borderRadius: 10,
          }}>
          <View
            style={{
              backgroundColor: '#1F366C',
              height: 40,
              width: '100%',
              borderBottomWidth: 1,
              borderBottomColor: '#E7E7E9',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
            }}>
            <View style={{width: '6%'}}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 10,
                  fontFamily: AppFonts.RubikMedium,
                }}>
                Add
              </Text>
            </View>

            <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
            <Text
              style={{
                color: 'white',
                fontSize: 10,
                fontFamily: AppFonts.RubikMedium,
                width: '20%',
              }}>
              Item
            </Text>
            <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
            <Text
              style={{
                color: 'white',
                fontSize: 10,
                fontFamily: AppFonts.RubikMedium,
                width: '15%',
              }}>
              Quantity
            </Text>
            <View style={{height: 40, width: 1, backgroundColor: '#E7E7E9'}} />
            <Text
              style={{
                color: 'white',
                fontSize: 10,
                fontFamily: AppFonts.RubikMedium,
              }}>
              Price
            </Text>
          </View>
          <View style={styles.extrasContainer}>
            <FlatList
              data={extras}
              renderItem={renderExtra}
              keyExtractor={item => item.id}
            />
          </View>
        </View>
        
        {/* Milage plan */}
        <View style={{marginLeft:18,marginTop:8}}>
    <Text style={styles.heading}>Mileage Plan</Text>
    </View>
  
  <FlatList
    // data={[1,2,3,4]} 
    data={[{ id: 1, km: '5000/Km', price: '5250 AED' }, { id: 2, km: '7000/Km', price: '6250 AED' }, { id: 3, km: '9000/Km', price: '7250 AED' }, { id: 4, km: '11000/Km', price: '8250 AED' }]} // Example data with unique ids

    horizontal={true}
   showsHorizontalScrollIndicator={false}

 
    renderItem={({item}) => {
      // const isSelected = selectedCard === item; // Check if this card is selected
      const isSelected = selectedCard === item.id; 
      return(
        <TouchableOpacity onPress={() => handleCardPress(item.id)} style={{ marginLeft: 16 }}>
        
      <View
        style={{width: width*0.40,
        //  backgroundColor: 'white',
        backgroundColor: isSelected ? '#1F366C' : 'white', // Change background if selected

         height:80, borderRadius:12,borderWidth:1,borderColor:AppColors.Line,justifyContent:'center',alignItems:'center',paddingBottom:10,paddingTop:10,marginTop:8}}>
       
         
           <View style={{}}>
            <View style={{ width: '80%' }}>
              <Text style={[styles.km, { color: isSelected ? 'white' : '#1F366C' }]}>
                5000/Km
              </Text>
              <Text style={[styles.AED, { color: isSelected ? 'white' : 'black' }]}>
                5250 AED
              </Text>
              <Text style={[styles.AED, { color: isSelected ? 'white' : 'black' }]}>
                Per month
              </Text>
            </View>
          </View>
          
        </View>
      </TouchableOpacity>
      );
    }}
  />
  
{/*  */}
<TouchableOpacity onPress={toggleDetails} style={{ backgroundColor: 'white', padding: 10, width: '88%', alignSelf: 'center', borderRadius: 12, borderWidth: 1, borderColor: AppColors.Line,marginTop:8,marginRight:10}}>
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
    <View>
    {/* <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setisModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>User data could not be retrieved.</Text>
            <Button title="Close" onPress={() => setisModalVisible(false)} />
          </View>
        </View>
      </Modal> */}
      </View>
        {/* Price Summary */}
        <View style={[styles.priceSummary,{marginTop:10}]}>
          <View style={{flexDirection: 'row'}}>
            <Image
              source={AppImage.Carlistingcar}
              style={{width: 88, height: 57, marginRight: 20}}
            />

            <View>
              <View>
              <Text
                style={{
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikSemiBold,
                }}>
                Your Vehicle
               
              </Text>
              </View>
            
               <View style={{ flexDirection: 'row',width:'60%'}}>
              {/* <View> */}
              <Text
                style={{
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikMedium,
              
                }}>
                Mitsubishi Attrage,Economy Cars, Automatic, Petrol
              </Text>
             
              <TouchableOpacity
          style={{
            backgroundColor: '#349FD8',
            // paddingVertical: 5,
            // paddingHorizontal: 10,
            padding:4,
            borderRadius: 5,
            width:77,
            height:35,
            alignSelf:'center',
            alignItems:'center',
            marginLeft:5
            // marginLeft: 10, // Adds some space between the text and the button
          }}
          onPress={() => {
            console.log('Change Vehicle Pressed');
          }}>
          <Text style={{ color: 'white', fontSize: 10, fontFamily: AppFonts.RubikMedium,textAlign:'center',fontWeight:500}}>
          Upgrade Vehicle
          </Text>
        </TouchableOpacity>
              </View>
              {/* <View>
              <Text
                style={{
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikMedium,
                }}>
                Cars, Automatic, Petrol
              </Text>
            </View> */}
           
        </View>
          </View>
          <View style={styles.priceDetails}>

          <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor:"#E7E7E9",
                borderBottomWidth:1
              }}>
              <Text style={styles.priceDetailItem}>Payment Method:  {paymentMethod}</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor:"#E7E7E9",
                borderBottomWidth:1
              }}>
              <Text style={styles.priceDetailItem}>Included in the rates</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>Car rate</Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>Inter emirates charges</Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>
                Super Collision Damage Waiver
              </Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>
                Collision Damage Waiver (CDW)
              </Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>
                Collision Damage Waiver (CDW)
              </Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>Navigation System</Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>VMD Charges</Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.priceDetailItem}>VAT</Text>
              <Text style={styles.priceDetailItem}>AED 15</Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={[
                  styles.priceDetailItem,
                  {fontFamily: AppFonts.RubikSemiBold},
                ]}>
                Total
              </Text>
              <Text
                style={[
                  styles.priceDetailItem,
                  {fontFamily: AppFonts.RubikSemiBold},
                ]}>
                AED 165.45
              </Text>
            </View>
            
           </View>
           
        </View>
    
    {/* <View
          style={{
            backgroundColor: 'white',
            marginLeft: 20,
            marginRight: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingBottom: 10,
            marginBottom: 80,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
             marginTop: -25,
          }}>
  <View style={styles.rentalAmountContainer}>
            <Text style={styles.rentalAmountText}>
              My Rental Amount AED 165.45
            </Text>
          </View>

          {/* Terms and conditions */}
          {/* <Text style={styles.infoText}>
            'Total' does not include any additional items you may select at the
            location or any costs arising from the rental (such as damage, fuel,
            Salik/Darb Charges or Traffic Fines).
          </Text> */}

          {/* Custom Checkboxes */}
          {/* <View style={styles.checkboxContainer}>
            <TouchableOpacity
              onPress={toggleTermsAccepted}
              style={styles.checkbox}>
              {termsAccepted && (
                <Image
                  source={AppImage.checkTick}
                  style={styles.checkboxSelected}
                />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxText}>
              I Agree to the Terms and Conditions
            </Text>
          </View>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              onPress={toggleAgeAccepted}
              style={styles.checkbox}>
              {ageAccepted && (
                <Image
                  source={AppImage.checkTick}
                  style={styles.checkboxSelected}
                />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxText}>
              I Agree to the age qualification terms
            </Text>
          </View>

          <Text style={styles.infoText}>
            By clicking on "Pay & Confirm Booking" you confirm that you
            understand and accept our{' '}
            <Text style={styles.linkText}>Rental Terms and Conditions</Text>
          </Text> */} 

          <TouchableOpacity
            style={styles.enquireButton}
            onPress={() => {handlePayAndConfirm()}}>
            <Text style={styles.enquireText}>Pay and confirm booking</Text>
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
          {/* </View> */}
          {/* Confirm Button */}
        
        {/* <TouchableOpacity
          style={styles.enquireButton}
          onPress={() => navigation.navigate('Address')}>
          <Text style={styles.enquireText}>Review and book</Text>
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
        </TouchableOpacity> */}
        <View style={{marginBottom:130}}></View>
        
      </ScrollView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={closeModal}>
        <TouchableOpacity
          style={[styles.modalContainertwo]}
          onPress={closeModal}>
          <View
            style={{
              backgroundColor: '#fff',

              marginHorizontal: 5,

              shadowColor: '#000',
              shadowOpacity: 0.1,
              shadowOffset: {width: 0, height: 2},
              shadowRadius: 8,
              elevation: 5,
              borderRadius: 10,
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
                Pick Up Location Time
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
              onPress={openModal}
              activeOpacity={1}
              style={{
                backgroundColor: AppColors.lightblue,
                height: 40,

                width: '100%',

                alignItems: 'center',
                justifyContent: 'center',
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              }}>
              <Text style={[styles.moreText, {fontSize: 14}]}>
                View Summary
              </Text>
            </TouchableOpacity> */}
          </View>
        </TouchableOpacity>
      </Modal>
      {/* <TouchableOpacity
        onPress={openModal}
        activeOpacity={1}
        style={{
          backgroundColor: AppColors.lightblue,
          height: 30,
          position: 'absolute',
          bottom: 90,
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

    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
    alignSelf: 'center',
  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  more: {
    backgroundColor: '#349FD8',
    borderRadius: 50,
    marginTop: 10,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    flexDirection: 'row',
    alignSelf: 'center',
    marginBottom: 120,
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
    padding: 20,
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
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerImage: {
    width: 176,
    height: 183,
  },
  headerTitle: {
    fontSize: 14,
    fontFamily: AppFonts.RubikBold,
    color: '#1B3D6B',
  },
  headerSubtitle: {
    backgroundColor: '#FFFFFF',
    padding: 7,
    borderRadius: 20,
    width: '90%',
    textAlign: 'center',
    fontSize: 12,
    // fontFamily: AppFonts.MontserratSemiBold,
    fontFamily: AppFonts.RubikBold,
    // color: '#1B3D6B',
    color: '#1B3D6B',
    
  },
  extrasContainer: {
    // backgroundColor: '#F8F8F8',
    padding: 10,
    borderRadius: 8,
   
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkIcon: {
    width: 15,
    height: 15,
  },
  optionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  optionLabel: {
    fontSize: 10,
    color: '#212529',
    fontFamily: AppFonts.RubikSemiBold,
  },
  optionPrice: {
    fontSize: 12,
    color: '#212529',
    fontFamily: AppFonts.RubikSemiBold,
  },
  priceSummary: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    elevation: 3,
    margin: 20,
    marginTop: 0,
    marginBottom: 40,
  },
  priceSummaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  carImage: {
    marginVertical: 10,
  },
  priceDetails: {
    marginTop: 10,
  },
  priceDetailItem: {
    fontSize: 12,
    marginBottom: 5,
    color: '#000000',
    fontFamily: AppFonts.RubikMedium,
  },
  totalAmount: {
    fontSize: 12,
    fontFamily: AppFonts.RubikBold,
    marginTop: 10,
    color: '#000',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  reviewButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    flex: 1,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  summaryButton: {
    backgroundColor: '#5cb85c',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  dropdownButton: {
    width: 45,
    backgroundColor: '#1F366C',
    borderWidth: 1,
    borderRadius: 5,
    height: 25,
    borderRadius: 20,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 8,
    justifyContent: 'space-between',
  },
  dropdown: {
    borderColor: '#ccc',
    borderWidth: 1,
    marginTop: 5,
    borderRadius: 5,
    position: 'absolute',
    zIndex: 1000,
    right: 30,
    top: 40,
    width: '30%',
  },
  dropdownItem: {
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
  counterButtonText:{
    color:"white",
    fontFamily:AppFonts.RubikMedium,
    fontSize:10
  },
  rentalAmountContainer: {
    backgroundColor: '#349FD8',
    padding: 7,
  
    alignItems: 'center',
    marginBottom: 15,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  rentalAmountText: {
    color: 'white',
    fontSize: 14,
    fontFamily: AppFonts.MontserratSemiBold,
  },
  infoText: {
    color: '#1F366C',
    fontSize: 12,
    fontFamily: AppFonts.MontserratSemiBold,
    paddingHorizontal: 10,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,

    paddingHorizontal: 10,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#1B3D6B',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxSelected: {
    width: 12,
    height: 12,
  },
  checkboxText: {
    fontSize: 12,
    color: '#1F366C',
    fontFamily: AppFonts.MontserratSemiBold,
  },
  linkText: {
    color: '#1B8BD9',
    textDecorationLine: 'underline',
  },
  confirmButton: {
    backgroundColor: '#1B3D6B',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  enquireButton: {
    backgroundColor: '#1F366C',
    height: 30,
    borderRadius: 50,

    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    alignSelf: 'center',
    marginTop: 10,
  },
  enquireText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
//////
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
km:{
  fontSize: 14,
  color: '#1F366C',
  fontWeight:"600"
},
AED:{
  fontSize: 12,
  color: '#212529',
  fontWeight:"500"
},
heading:{
  fontSize: 14,
  color: '#1F366C',
  fontWeight:"600" 
},
///////////////////////////////////
modalContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0,0,0,0.5)',
},
modalContent: {
  width: 300,
  padding: 20,
  backgroundColor: 'white',
  borderRadius: 10,
  alignItems: 'center',
},
modalContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
},
modalContent: {
  width: '85%',
  backgroundColor: 'white',
  padding: 20,
  borderRadius: 10,
  alignItems: 'center',
},
modalText: {
  fontSize: 16,
  fontFamily: AppFonts.RubikSemiBold,
  color:'#1F366C',
  fontWeight:'600',
  marginBottom: 15,
  textAlign: 'center',
},
modalButton: {
  backgroundColor: AppColors.blue,
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 5,
},
modalButtonText: {
  color: 'white',
  fontSize: 14,
  fontFamily: AppFonts.RubikSemiBold,
},
modalImage:{
  height:22,
  width:20,
resizeMode:'contain'
},
authImage:{
  height:184,
  width:275,
resizeMode:'contain'
},
///////////
buttonContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  position: 'absolute',
  bottom: 10,
  marginLeft: 10,
  width: '100%',
  justifyContent: 'space-between',
},
signUpButton: {
  flex: 1,
  marginRight: 5,
},
loginButton: {
  flex: 1,
  marginLeft: 5,
},
signUpButtonContent: {
  justifyContent: 'center',
  alignItems: 'center',
  height: 30,
  paddingHorizontal: 30,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: AppColors.shineblue,
},
loginButtonContent: {
  justifyContent: 'center',
  alignItems: 'center',
  height: 30,
  paddingHorizontal: 30,
  borderRadius: 20,
  backgroundColor: AppColors.lightblue,
},
signUpButtonText: {
  color: AppColors.blue,
  fontSize: 12,
  fontWeight: '600',
},
loginButtonText: {
  color: AppColors.white,
  fontSize: 12,
  fontWeight: '600',
},
});
////

export default BookingCar;
