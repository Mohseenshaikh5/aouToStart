import React, {useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import AppFonts from '../../../Constant/AppFonts';
import AppColors from '../../../Constant/AppColors';

const NewsletterSubscription = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim() !== '') {
      // Set the subscribed state to true if email is entered
      setSubscribed(true);
    } else {
      // Optionally, handle empty email case
      alert('Please enter a valid email');
    }
  };

  return (
    <View style={styles.startWithNews}>
      <Text style={styles.heading}>Newsletter</Text>
      <Text style={styles.subheading}>
        Subscribe to get special offers, free giveaways and great deals
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderColor: '#1B3D6B',
          borderWidth: 1,
          borderRadius: 20,
          backgroundColor: 'white',
        }}>
        <TextInput
          style={styles.input}
          placeholder="Your-email@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholderTextColor={"#CBCBCB"}

        />

        <TouchableOpacity style={styles.button} onPress={handleSubscribe}>
          <Text style={styles.buttonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>
      {subscribed && (
        <Text style={styles.successMessage}>
          You have successfully subscribed to the Autostrad Newsletter
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  startWithNews: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    backgroundColor: '#f4f4f4', // Light background color
  },
  heading: {
    fontSize: 16,
    fontFamily: AppFonts.RubikBold,
    marginBottom: 10,
    color: '#1B3D6B', // Dark text color
  },
  subheading: {
    fontSize: 12,
    color: '#212529',
    marginBottom: 20,
    fontFamily: AppFonts.MontserratMedium,
    marginRight: 20,
  },
  input: {
    width: '70%', // Make input field full width
    fontFamily: AppFonts.RubikRegular,
    color: AppColors.Tab,
    paddingLeft: 10,
    paddingVertical: 3,
  },
  button: {
    backgroundColor: '#349FD8',
    paddingVertical: 5,
width:"29%",
alignItems:"center",
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  successMessage: {
    color: '#008000',
    marginTop: 5,
    fontFamily: AppFonts.RubikMedium,
    fontSize: 10,
    textAlign: 'center',
  },
});

export default NewsletterSubscription;
