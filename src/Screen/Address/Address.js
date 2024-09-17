import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';
import AppColors from '../../Constant/AppColors';
import Dropp from '../Dashboard/HOME/Dropp';
import PersonalDetails from './Personal';

const Address = ({navigation}) => {
  const [expandedItemId, setExpandedItemId] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({1: 'no'});
  const [selectedOptionstwo, setSelectedOptionstwo] = useState({1: 'no'});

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

  const FAQItem = ({id, question, answer, showToggle, isLastItem}) => {
    const isExpanded = expandedItemId === id;

    return (
      <View style={[styles.faqItem, !isLastItem && styles.faqItemWithBorder]}>
        <TouchableOpacity
          onPress={() => toggleExpand(id)}
          style={styles.questionContainer}>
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
            {/* Render the toggle button and input field only for the first FAQ item */}
            {showToggle && id === 1 && (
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
                      borderColor: '#E7E7E9',
                      width: 18,
                      height: 16,
                      borderWidth: 1,
                      marginTop: 6,
                    }}>
                    <Image
                      style={{width: 16, height: 16}}
                      source={AppImage.checkTick}
                      resizeMode="contain"
                    />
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
                  <View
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
                    }}>
                    <Text
                      style={{
                        color: '#CBCBCB',
                        fontSize: 12,
                        fontFamily: AppFonts.MontserratMedium,
                      }}>
                      Abu Dhabi
                    </Text>
                    <Image
                      source={AppImage.DropWhite}
                      tintColor={'black'}
                      style={{width: 12, height: 12, resizeMode: 'center'}}
                    />
                  </View>

                  <View
                    style={{
                      borderColor: '#1B3D6B',
                      borderWidth: 1,
                      height: 30,
                      borderRadius: 30,
                      width: '68%',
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
                      source={AppImage.location}
                      tintColor={'black'}
                      style={{width: 15, height: 14, resizeMode: 'center'}}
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
            )}
           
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
    {
      id: 5,
      question: 'Can I drive the hired vehicle outside UAE?',
      answer: 'No, the vehicle is not allowed to be driven...',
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
  },
  faqItem: {
    paddingBottom: 10,
    marginTop: 20,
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
});

export default Address;
