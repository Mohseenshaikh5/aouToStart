import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, StyleSheet } from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';
const Radiobutton = () => {
  const [productKnowledge, setProductKnowledge] = useState(null);
  const [professionalism, setProfessionalism] = useState(null);
  const [friendliness, setFriendliness] = useState(null);
  const [timelyResponse, setTimelyResponse] = useState(null);
  const [vehicleRating, setVehicleRating] = useState(null);
  const [cleanliness, setCleanliness] = useState(null);
  const [emirate, setEmirate] = useState('');

  const options = ['Excellent', 'Good', 'Average', 'Fair', 'Poor'];
  const ratings = ['Excellent', 'Good', 'Average', 'Fair', 'Poor'];

  const handleSubmit = () => {
    Alert.alert('Survey Submitted', 'Thank you for your feedback!');
  };

  const renderRadioGroup = (data, selectedValue, setSelectedValue) => {
    return (
      <View style={styles.radioRow}>
        {data.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.radioButtonContainer}
            onPress={() => setSelectedValue(option)}
          >
            <View style={{alignItems:"center",justifyContent:"center",}}>
              <Text style={styles.radioLabel}>{option}</Text>
            <View style={styles.radioCircle}>
              {selectedValue === option && <View style={styles.radioInnerCircle} />}
            </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <ScrollView style={{ }}>
      <Text style={styles.title}>What are your thoughts about the representative who attended you? He/She has:</Text>

      {/* Product Knowledge */}
      <Text style={styles.label}>Product Knowledge</Text>
      {renderRadioGroup(ratings, productKnowledge, setProductKnowledge)}

      {/* Professionalism */}
      <Text style={styles.label}>Professionalism</Text>
      {renderRadioGroup(options, professionalism, setProfessionalism)}

      {/* Friendliness */}
      <Text style={styles.label}>Friendliness</Text>
      {renderRadioGroup(options, friendliness, setFriendliness)}

      {/* Timely Response */}
      <Text style={styles.label}>Timely Response</Text>
      {renderRadioGroup(options, timelyResponse, setTimelyResponse)}

      {/* Vehicle Rating */}
      <Text style={styles.label}>Reliability</Text>
      {renderRadioGroup(options, vehicleRating, setVehicleRating)}

      {/* Cleanliness */}
      <Text style={styles.label}>Cleanliness</Text>
      {renderRadioGroup(options, cleanliness, setCleanliness)}

    
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 12,
    fontFamily:AppFonts.RubikSemiBold,
   
    color:"#1B3D6B",
    marginLeft:5
  },
  label: {
    marginTop: 10,
    fontSize: 12,
fontFamily:AppFonts.MontserratSemiBold,
color:"#1B3D6B",
textAlign:"center"
  },
  radioRow: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Wraps items if they don't fit in a single row
    marginTop: 10,
    marginBottom: 0,
    
    borderBottomColor:"#E7E7E9",
    borderBottomWidth:1,
    justifyContent:"space-between"
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
   
    marginBottom: 10,
 
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#1F366C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInnerCircle: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#1F366C',
  },
  radioLabel: {
   
    fontSize: 10,
    color:"#1F366C",
    fontFamily:AppFonts.RubikMedium,
   
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Radiobutton;

