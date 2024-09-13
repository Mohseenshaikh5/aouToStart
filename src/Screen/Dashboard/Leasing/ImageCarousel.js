import React, { useRef, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import AppImage from '../../../Constant/AppImage';

const { width } = Dimensions.get('window');

const imageData = [
  { id: '1', image: AppImage.busfront },
  { id: '2', image: AppImage.businterior },
  { id: '3', image: AppImage.busside },
  
];

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < imageData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      flatListRef.current.scrollToIndex({ index: currentIndex - 1 });
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.imageContainer}>
    <Image source={item.image}  style={styles.image}/>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.arrowButtonLeft} onPress={handlePrevious}>
        <Image source={AppImage.leftarrow} style={styles.arrowIcon} />
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        data={imageData}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        pagingEnabled
      />

      <TouchableOpacity style={styles.arrowButtonRight} onPress={handleNext}>
        <Image source={AppImage.Rightarrow} style={styles.arrowIcon} />
      </TouchableOpacity>
    </View>
  );
};

export default ImageCarousel;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: width * 0.8,
    height: 310,
    resizeMode: 'contain',
    // backgroundColor:'yellow'
  },
  image: {
    width: width * 0.8,
    height: 310,
    resizeMode: 'contain',
  },
  arrowButtonLeft: {
    position: 'absolute',
    left: 8,
    zIndex: 1,
  },
  arrowButtonRight: {
    position: 'absolute',
    right: 8,
    zIndex: 1,
  },
  arrowIcon: {
    width: 30,
    height: 30,
    // tintColor: 'white',
  },
});
