import React, { useRef, useState } from "react";
import { Image, ImageBackground, SafeAreaView, ScrollView, Text, useWindowDimensions, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import AppImage from "../../../Constant/AppImage";

function CarouselCar() {
  const windowWidth = useWindowDimensions().width;
  // const [data] = useState([...new
  //    Array(4).keys()]);
  const data=[
    {id: '1',image: AppImage.Carousel1},
    {id: '2',image: AppImage.Carousel2},
    {id: '3',image: AppImage.Carousel3},
    {id: '4',image: AppImage.Carousel4},
    {id: '5',image: AppImage.Carousel5},
    {id: '6',image: AppImage.Carousel6},
    {id: '7',image: AppImage.Carousel7},
  ]
  console.log('data',data)

  const ref = useRef(null);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Carousel
        width={windowWidth}
        height={68.36}
        loop
        ref={ref}
        data={data}
        autoPlayInterval={3000}
        autoPlay={true}
        pagingEnabled
        renderItem={({ index,item }) => (
          <View style={{ 
            justifyContent: 'center',
           alignItems: 'center',
            // height: '100%' ,
            backgroundColor:'red'}}>
            {/* <Text> {item?.title}</Text> */}
            <Image
            source={item?.image}
            style={{
               height:'100%',
               width:'100%',
              resizeMode:'cover'}}
            />

          </View>
        )}
        onSnapToItem={(index) => console.log("Current index:", index)}
      />
      <ScrollView style={{ flex: 1 }}>
        {/* Add any additional content here */}
      </ScrollView>
    </SafeAreaView>
  );
}

export default CarouselCar;
