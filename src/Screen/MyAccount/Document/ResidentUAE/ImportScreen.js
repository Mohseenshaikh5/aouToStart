import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import DatePicker from 'react-native-date-picker';

import AppColors from '../../../../Constant/AppColors';
import CustomeHeaderBack from '../../../../Components/CustomeHeaderBack';
import AppImage from '../../../../Constant/AppImage';
import BottomTab from '../../../../Components/BottomTab';

const ImportScreen = ({ navigation, route }) => {
  const conf=route?.params?.conf

  const [issueDate, setIssueDate] = useState(new Date());
  const [expiryDate, setExpiryDate] = useState(new Date());
  const [isIssueDatePickerVisible, setIssueDatePickerVisibility] = useState(false);
  const [isExpiryDatePickerVisible, setExpiryDatePickerVisibility] = useState(false);

  const showIssueDatePicker = () => {
    setIssueDatePickerVisibility(true);
  };

  const hideIssueDatePicker = () => {
    setIssueDatePickerVisibility(false);
  };

  const handleIssueDateConfirm = (date) => {
    setIssueDate(date);
    hideIssueDatePicker();
  };

  const showExpiryDatePicker = () => {
    setExpiryDatePickerVisibility(true);
  };

  const hideExpiryDatePicker = () => {
    setExpiryDatePickerVisibility(false);
  };

  const handleExpiryDateConfirm = (date) => {
    if (date >= issueDate) {
      setExpiryDate(date);
    } else {
      Alert.alert("Invalid Date", "Expiry date cannot be earlier than the issue date.");
    }
    hideExpiryDatePicker();
  };

  const handleNext=()=>{
    if(conf==1){
      navigation.navigate('Scanner',{conf:2})
    }else{
      navigation.navigate('UAEDrivingLicense')
    }
  }
  return (
    <View style={styles.container}>
      <CustomeHeaderBack 
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
        titlestyle={{ fontWeight: '600', fontSize: 16 }}
        rightBtn={
          <TouchableOpacity>
            <Image
              source={AppImage.Language}
              style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.Blue }}
            />
          </TouchableOpacity>
        }
      />
      
      <View style={styles.blueBox}>
        <View style={styles.heading}>
          <Text style={styles.headingText}>UAE Driving License{conf}</Text>
          
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder='Enter your text here'
              placeholderTextColor={AppColors.gray}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.text}>Issue Date</Text>
            <TouchableOpacity onPress={showIssueDatePicker}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputField}>{issueDate.toLocaleDateString()}</Text>
              </View>
            </TouchableOpacity>
          </View>
          
          <View style={styles.column}>
            <Text style={styles.text}>Expiry Date</Text>
            <TouchableOpacity onPress={showExpiryDatePicker}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputField}>{expiryDate.toLocaleDateString()}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={() => handleNext()}>
          <View style={styles.loginButtonContent}>
            <Text style={styles.loginButtonText}>Continue</Text>
          </View>
        </TouchableOpacity>
      </View>

      <DatePicker
        modal
        open={isIssueDatePickerVisible}
        date={issueDate}
        mode="date"
        onConfirm={handleIssueDateConfirm}
        onCancel={hideIssueDatePicker}
      />

      <DatePicker
        modal
        open={isExpiryDatePickerVisible}
        date={expiryDate}
        mode="date"
        onConfirm={handleExpiryDateConfirm}
        onCancel={hideExpiryDatePicker}
      />
      <BottomTab/>
    </View>
  );
};

export default ImportScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  blueBox: {
    width: 347,
    marginTop: 10,
    backgroundColor: AppColors.shineblue,
    borderRadius: 14,
    padding: 15,
  },
  heading: {
    alignItems: 'center',
  },
  headingText: {
    fontSize: 14,
    fontWeight: '500',
    color: AppColors.white,
  },
  inputWrapper: {
    width: 329, 
    backgroundColor: AppColors.white,
    borderRadius: 20,
    paddingLeft: 10,
    marginTop: 15,
    borderWidth: 0.8,
    borderColor: AppColors.Line,
  },
  input: {
    height: 35,
    padding: 9,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  column: {
    width: '48%',
  },
  inputContainer: {
    backgroundColor: AppColors.white,
    borderRadius: 50,
    borderWidth: 0.8,
    borderColor: AppColors.Line,
    marginTop: 5,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  inputField: {
    color: AppColors.sign_in_with_Apple,
  },
  text: {
    fontWeight: '500',
    fontSize: 12,
    color: AppColors.white,
  },
  loginButton: {
    width: '50%',
    alignSelf: 'center',
    marginTop: 15,
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.golden,
    width: 162,
  },
  loginButtonText: {
    color: AppColors.black,
    fontSize: 12,
    fontWeight: '600',
  },
});
