import React, { useRef, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import AppImage from '../../Constant/AppImage';

const carImages = [
    { id: 1, src: AppImage.Carlistingcar },
  { id: 2, src: AppImage.Carlistingcar },
  { id: 3, src: AppImage.Carlistingcar },
];

const CustomCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < carImages.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current.scrollToIndex({ animated: true, index: nextIndex });
      setCurrentIndex(nextIndex);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      flatListRef.current.scrollToIndex({ animated: true, index: prevIndex });
      setCurrentIndex(prevIndex);
    }
  };

  const handleScroll = (event) => {
    const newIndex = Math.round(event.nativeEvent.contentOffset.x / 320); // Adjust based on image width + margin
    setCurrentIndex(newIndex);
  };

  return (
    <View style={styles.carouselContainer}>
      <TouchableOpacity 
        onPress={handlePrevious} 
        disabled={currentIndex === 0} 
        style={styles.arrowButton}>
        <Image source={AppImage.LeftArrow} style={styles.arrowImage} />
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        horizontal
        data={carImages}
        renderItem={({ item }) => <Image source={item.src} style={styles.carImage} />}
        keyExtractor={item => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        pagingEnabled={true} // Ensures one item is shown at a time
        onScroll={handleScroll} // Update the index on drag
          scrollEventThrottle={16} // Controls how often the onScroll event is fired
      />

      <TouchableOpacity 
        onPress={handleNext} 
        disabled={currentIndex === carImages.length - 1} 
        style={styles.arrowButton}>
        <Image source={AppImage.Rightarrow} style={styles.arrowImage} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  carImage: {
    width: 269,
    height: 149,
    resizeMode: "contain",
    marginHorizontal: 10,
  },
  arrowButton: {
    padding: 10,
  },
  arrowImage: {
    width: 24,
    height: 24,
  },
});

export default CustomCarousel;
