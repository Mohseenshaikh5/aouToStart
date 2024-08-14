
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppColors from '../../../Constant/AppColors'

const ResetPassword = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <CustomeHeaderBack 
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
      />
      <View style={styles.outerContainer}>
        <View style={styles.innerContainer}>
          <View style={styles.heading}>
            <Text style={styles.headingText}>Reset Password</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Current Password</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>New Password</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Confirm New Password</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder='Enter your text here'
                placeholderTextColor={AppColors.gray}
              />
            </View>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Billing')}>
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>Save Change</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.goBack()}>
              <View style={styles.cancelButtonContent}>
                <Text style={styles.loginButtonText}>Cancel</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

export default ResetPassword

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  outerContainer: {
    flex: 1,
    backgroundColor: AppColors.white,
    alignItems: 'center',
    paddingTop: 10,
  },
  innerContainer: {
    width: '91%',
    backgroundColor: AppColors.Blue,
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: 20,
  },
  heading: {
    marginTop: 20,
  },
  headingText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.white,
  },
  inputGroup: {
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  labelContainer: {
    marginVertical: 7,
  },
  label: {
    color: AppColors.white,
    fontWeight: '500',
    fontSize: 10,
  },
  inputWrapper: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderRadius: 20,
  },
  input: {
    height: 35,
    padding: 9,
    borderRadius: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-evenly',
    width: '100%',
  },
  loginButton: {
    width: '45%',
  },
  loginButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.golden,
  },
  cancelButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    borderRadius: 20,
    backgroundColor: AppColors.white,
  },
  loginButtonText: {
    color: AppColors.Loginblack,
    fontSize: 12,
    fontWeight: '600',
  },
})
