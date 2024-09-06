import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Collapsible from 'react-native-collapsible';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';

const FAQItem = ({ question, answer, isLastItem }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleExpanded = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <View style={[styles.faqItem, !isLastItem && styles.faqItemWithBorder]}>
      <TouchableOpacity onPress={toggleExpanded} style={styles.questionContainer}>
        <Text style={styles.question}>{question}</Text>
        {/* Rotate the icon based on isCollapsed */}
        <Image
          source={AppImage.Dropdown}  // Use the same icon
          style={[
            styles.icon, 
            { transform: [{ rotate: isCollapsed ? '0deg' : '180deg' }] } // Rotate on expansion
          ]}
        />
      </TouchableOpacity>
      <Collapsible collapsed={isCollapsed}>
        <Text style={styles.answer}>{answer}</Text>
      </Collapsible>
    </View>
  );
};

const FaqScreen = () => {
  const faqData = [
    {
      question: 'What are the requirements for a car rental?',
      answer: `Age: Renters must be 21 years old for the rental of cars...`,
    },
    {
      question: 'What is the minimum rental period?',
      answer: `The minimum rental period is...`,
    },
    {
      question: 'Will I get a car with a full tank of fuel?',
      answer: `Yes, all cars are provided with a full tank...`,
    },
    {
      question: 'What should I do during an accident?',
      answer: `In the case of an accident...`,
    },
    {
      question: 'Can I drive the hired vehicle outside UAE?',
      answer: `No, the vehicle is not allowed to be driven...`,
    },
  ];

  return (
    <View style={styles.container}>
      {faqData.map((faq, index) => (
        <FAQItem
          key={index}
          question={faq.question}
          answer={faq.answer}
          isLastItem={index === faqData.length - 1} // Pass whether it is the last item
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    backgroundColor: "white",
    borderRadius: 12,
    borderColor: "#E7E7E9",
    elevation: 1,
  },
  faqItem: {
    paddingBottom: 10,
  },
  faqItemWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  question: {
    fontSize: 12,
    color: "#212529",
    fontFamily: AppFonts.RubikSemiBold,
  },
  icon: {
    width: 8,
    height: 4,
    resizeMode: "contain",
  },
  answer: {
    paddingTop: 10,
    fontSize: 12,
    color: "#212529",
    fontFamily: AppFonts.RubikMedium,
    paddingHorizontal:10
  },
});

export default FaqScreen;
