import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';
import AppColors from '../../Constant/AppColors';
import Dropp from '../Dashboard/HOME/Dropp';
import PersonalDetails from './Personal';
import BillingAddress from '../MyAccount/Billing/BillingCopy';
import Billing from './Billing';
import BottomTab from '../../Components/BottomTab';
import Placedrop from './Placedrop';

const Address = ({navigation}) => {
  const [expandedItemId, setExpandedItemId] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({1: 'no'});
  const [selectedOptionstwo, setSelectedOptionstwo] = useState({1: 'no'});
  const [selectedOption, setSelectedOption] = useState('Abu Dhabi');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  // State to track if the checkbox is checked
  const [isChecked, setIsChecked] = useState(false);

  // Toggle checkbox state
  const toggleCheckbox = () => {
    setIsChecked(!isChecked);
  };
  const options = ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman'];

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const selectOption = option => {
    setSelectedOption(option);
    setDropdownVisible(false);
  };
  const handleOptionChange = (id, option) => {
    setSelectedOptions(prevOptions => ({
      ...prevOptions,
      [id]: option,
    }));
  };

  const handleOptionChangetwo = (id, option) => {
    setSelectedOptionstwo(prevOptions => ({
      ...prevOptions,
      [id]: option,
    }));
  };
  const toggleExpand = id => {
    setExpandedItemId(prevId => (prevId === id ? null : id));
  };

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [ageAccepted, setAgeAccepted] = useState(false);

  const toggleTermsAccepted = () => setTermsAccepted(!termsAccepted);
  const toggleAgeAccepted = () => setAgeAccepted(!ageAccepted);

  const handleConfirmBooking = () => {
    if (termsAccepted && ageAccepted) {
      console.log('Booking Confirmed');
    } else {
      console.log('Please accept the terms to proceed.');
    }
  };

  const [isModalVisible, setModalVisible] = useState(false);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const FAQItem = ({id, question, answer, showToggle, isLastItem}) => {
    const isExpanded = expandedItemId === id;

    return (
      <View style={[styles.faqItem, !isLastItem && styles.faqItemWithBorder]}>
        <TouchableOpacity
          onPress={() => toggleExpand(id)}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 10,
            paddingHorizontal: 10,
            backgroundColor: '#1B3D6B',
            borderRadius: isExpanded ? 0 : 20,
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
          }}>
          <Text style={styles.question}>{question}</Text>
          <Image
            tintColor={'white'}
            source={AppImage.Dropdown}
            style={[
              styles.iconnn,
              {transform: [{rotate: isExpanded ? '180deg' : '0deg'}]},
            ]}
          />
        </TouchableOpacity>
        {isExpanded && (
          <View
            style={{backgroundColor: 'white', padding: 10, borderRadius: 10}}>
            {/* Render content for Address */}
            {id === 1 && (
              <>
                <>
                  <Text
                    style={{
                      color: AppColors.shineblue,
                      fontFamily: AppFonts.MontserratSemiBold,
                      fontSize: 12,
                      paddingBottom: 10,
                    }}>
                    Would you like the car to be delivered to you?
                  </Text>
                  <View style={styles.toggleContainer}>
                    <TouchableOpacity
                      style={[
                        styles.toggleButton,
                        selectedOptions[id] === 'yes' && styles.activeButton,
                      ]}
                      onPress={() => handleOptionChange(id, 'yes')}>
                      <Text
                        style={[
                          styles.toggleText,
                          selectedOptions[id] === 'yes' && styles.activeText,
                        ]}>
                        Yes
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.toggleButton,
                        selectedOptions[id] === 'no' && styles.activeButton,
                      ]}
                      onPress={() => handleOptionChange(id, 'no')}>
                      <Text
                        style={[
                          styles.toggleText,
                          selectedOptions[id] === 'no' && styles.activeText,
                        ]}>
                        No
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <Text
                    style={{
                      color: AppColors.shineblue,
                      fontFamily: AppFonts.MontserratMedium,
                      fontSize: 12,
                      marginTop: 5,
                    }}>
                    Please type your pickup address here*
                  </Text>
                  <TextInput
                    style={styles.inputCoupen}
                    placeholder="Max 200 characters"
                    placeholderTextColor={'#CBCBCB'}
                    textAlignVertical="top"
                  />
                  <Text
                    style={{
                      color: AppColors.shineblue,
                      fontFamily: AppFonts.MontserratSemiBold,
                      fontSize: 12,
                      paddingBottom: 10,
                      paddingTop: 5,
                    }}>
                    After your rental finishes, would you like us to collect the
                    car?
                  </Text>

                  <View style={styles.toggleContainer}>
                    <TouchableOpacity
                      style={[
                        styles.toggleButton,
                        selectedOptionstwo[id] === 'yes' && styles.activeButton,
                      ]}
                      onPress={() => handleOptionChangetwo(id, 'yes')}>
                      <Text
                        style={[
                          styles.toggleText,
                          selectedOptionstwo[id] === 'yes' && styles.activeText,
                        ]}>
                        Yes
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.toggleButton,
                        selectedOptionstwo[id] === 'no' && styles.activeButton,
                      ]}
                      onPress={() => handleOptionChangetwo(id, 'no')}>
                      <Text
                        style={[
                          styles.toggleText,
                          selectedOptionstwo[id] === 'no' && styles.activeText,
                        ]}>
                        No
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={{flexDirection: 'row'}}>
                    <View
                      style={{
                      
                        marginTop: 6,
                      }}>
                      <TouchableOpacity
                        onPress={toggleCheckbox}
                        style={{
                          borderWidth: 1,
                          height: 16,
                          width: 16,
                          borderColor: '#E7E7E9',
                        }}>
                          {
                          isChecked
                          ?
                        <Image
                          style={{width: 16, height: 16}}
                          source={AppImage.checkTick}
                          resizeMode="contain"
                        />
                        :null}
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={{
                        color: AppColors.shineblue,
                        fontFamily: AppFonts.MontserratSemiBold,
                        fontSize: 12,
                        paddingBottom: 10,
                        paddingTop: 5,
                      }}>
                       Pickup and delivery address are the same
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    {/* <TouchableOpacity
                      style={{
                        borderColor: '#1B3D6B',
                        borderWidth: 1,
                        height: 30,
                        borderRadius: 30,
                        width: '30%',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: 7,
                        flexDirection: 'row',
                      }}
                      onPress={toggleDropdown}>
                      <Text
                        style={{
                          color: '#CBCBCB',
                          fontSize: 12,
                          fontFamily: AppFonts.MontserratMedium,
                        }}>
                        {selectedOption}
                      </Text>
                      <Image
                        source={AppImage.DropWhite}
                        tintColor={'black'}
                        style={{width: 12, height: 12, resizeMode: 'center'}}
                      />
                    </TouchableOpacity>

                    {dropdownVisible && (
                      <View
                        style={{
                          backgroundColor: 'white',
                          position: 'absolute',
                          zIndex: 1000,
                          elevation: 1,
                          padding: 10,
                          top: 30,
                        }}>
                        {options.map((option, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.dropdownItem}
                            onPress={() => selectOption(option)}>
                            <Text style={styles.optionText}>{option}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )} */}
                    <View style={{width:"35%"}}>
                    <Placedrop/>
                    </View>
                    <View
                      style={{
                        borderColor: '#1B3D6B',
                        borderWidth: 1,
                        height: 30,
                        borderRadius: 30,
                        width: '64%',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: 7,
                        flexDirection: 'row',
                      }}>
                      <Text
                        style={{
                          color: '#CBCBCB',
                          fontSize: 12,
                          fontFamily: AppFonts.MontserratMedium,
                        }}>
                        Select Address
                      </Text>
                      <Image
                        source={AppImage.maplocationn}
                        tintColor={'black'}
                        style={{width: 11, height: 15, resizeMode:"contain" }}
                      />
                    </View>
                  </View>
                 
                 
                 
                  <Text
                    style={{
                      color: AppColors.shineblue,
                      fontFamily: AppFonts.MontserratMedium,
                      fontSize: 12,
                      marginTop: 5,
                    }}>
                    Please type your pickup address here*
                  </Text>
                  <TextInput
                    style={styles.inputCoupen}
                    placeholder="Max 200 characters"
                    placeholderTextColor={'#CBCBCB'}
                    textAlignVertical="top"
                  />
                  {/* <PersonalDetails/> */}
                </>
              </>
            )}

            {id === 2 && (
              <>
                <PersonalDetails />
              </>
            )}

            {id === 3 && (
              <>
                <Billing />
              </>
            )}

            {id === 4 && (
              <>
                {/* <Text
                  style={{
                    color: AppColors.shineblue,
                    fontFamily: AppFonts.MontserratSemiBold,
                    fontSize: 12,
                    paddingBottom: 10,
                  }}>
                  Please enter your personal information
                </Text> */}
                <TextInput
                  style={styles.inputCoupen}
                  placeholder="Enter your text here.."
                  placeholderTextColor={'#CBCBCB'}
                  textAlignVertical="top"
                />
              </>
            )}

            {/* Add more conditions here for other FAQ items, e.g., Billing Information, etc. */}
          </View>
        )}
      </View>
    );
  };

  const faqData = [
    {
      id: 1,
      question: 'Address',
      answer: 'Age: Renters must be 21 years old for the rental of cars...',
    },
    {
      id: 2,
      question: 'Personal Information',
      answer: 'The minimum rental period is...',
    },
    {
      id: 3,
      question: 'Your Billing Information',
      answer: 'Yes, all cars are provided with a full tank...',
    },
    {
      id: 4,
      question: 'Special Requests',
      answer: 'In the case of an accident...',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{margin: 20}}>
          {faqData.map((faq, index) => (
            <FAQItem
              key={faq.id}
              id={faq.id}
              question={faq.question}
              answer={faq.answer}
              showToggle={faq.id === 1} // Toggle button only for the first FAQ item
              isLastItem={index === faqData.length - 1}
            />
          ))}
        </View>

        <View style={styles.priceSummary}>
          <View style={{flexDirection: 'row'}}>
            <Image
              source={AppImage.Carlistingcar}
              style={{width: 88, height: 57, marginRight: 20}}
            />

            <View>
              <Text
                style={{
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikSemiBold,
                }}>
                Your Vehicle
              </Text>
              <Text
                style={{
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikMedium,
                }}>
                Mitsubishi Attrage,
              </Text>
              <Text
                style={{
                  color: '#212529',
                  fontSize: 12,
                  fontFamily: AppFonts.RubikMedium,
                }}>
                Economy Cars, Automatic, Petrol
              </Text>
            </View>
          </View>
          <View style={styles.priceDetails}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor: '#E7E7E9',
                borderBottomWidth: 1,
              }}>
              <Text style={styles.priceDetailItem}>
                Payment Method: Pay Now
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor: '#E7E7E9',
                borderBottomWidth: 1,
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

        <View
          style={{
            backgroundColor: 'white',
            margin: 20,
            marginTop: 0,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingBottom: 10,
            marginBottom: 80,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            marginTop: -10,
          }}>
          {/* Rental Amount Section */}
          <View style={styles.rentalAmountContainer}>
            <Text style={styles.rentalAmountText}>
              My Rental Amount AED 165.45
            </Text>
          </View>

          {/* Terms and conditions */}
          <Text style={styles.infoText}>
            'Total' does not include any additional items you may select at the
            location or any costs arising from the rental (such as damage, fuel,
            Salik/Darb Charges or Traffic Fines).
          </Text>

          {/* Custom Checkboxes */}
          <View style={styles.checkboxContainer}>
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
          </Text>

          <TouchableOpacity
            style={styles.enquireButton}
            onPress={() => navigation.navigate('PaymentGateway')}>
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
          {/* Confirm Button */}
        </View>
        <View style={{marginTop: 50}} />
      </ScrollView>
      <TouchableOpacity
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
        <Text
          style={[
            styles.moreText,
            {
              fontSize: 14,
              color: 'white',
              fontFamily: AppFonts.MontserratSemiBold,
            },
          ]}>
          View Plan Summary
        </Text>
      </TouchableOpacity>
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
              <Text
                style={[
                  styles.moreText,
                  {
                    fontSize: 12,
                    color: 'white',
                    fontFamily: AppFonts.MontserratSemiBold,
                  },
                ]}>
                View Summary
              </Text>
            </TouchableOpacity> */}
          </View>
        </TouchableOpacity>
      </Modal>
      <BottomTab />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    flex: 1,
  },
  faqItem: {
    paddingBottom: 10,
  },
  faqItemWithBorder: {},
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#1B3D6B',
    borderRadius: 20,
  },
  question: {
    fontSize: 12,
    color: 'white',
    fontFamily: AppFonts.RubikSemiBold,
  },
  icon: {
    width: 8,
    height: 4,
    resizeMode: 'contain',
  },
  answer: {
    paddingTop: 10,
    fontSize: 12,
    color: '#212529',
    fontFamily: AppFonts.RubikMedium,
    paddingHorizontal: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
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
    fontFamily: AppFonts.RubikRegular,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.white,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  iconnn: {
    width: 8,
    height: 4,
    resizeMode: 'contain',
  },
  containerr: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  toggleContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#003366',
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: '#003366',
    padding: 3,
    height: 30,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#003366',
  },
  activeButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  toggleText: {
    fontSize: 10,
    color: '#fff',
    fontFamily: AppFonts.RubikBold,
  },
  activeText: {
    color: AppColors.Blue,
    fontSize: 10,
    fontFamily: AppFonts.RubikBold,
  },
  inputCoupen: {
    color: AppColors.Tab,
    fontSize: 12,
    fontFamily: AppFonts.MontserratRegular,
    paddingVertical: 5,
    borderColor: '#1B3D6B',
    borderWidth: 1,
    borderRadius: 12,
    height: 90,
    marginTop: 10,
    padding: 10,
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
    marginTop: -20,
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
  modalContainertwo: {
    flex: 1,
    justifyContent: 'flex-end',

    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
});

export default Address;
