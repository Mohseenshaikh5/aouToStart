import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import AppImage from '../Constant/AppImage'; // Adjust the path as needed
import AppColors from '../Constant/AppColors';

const BackButton = ({navigation}) => {
    // console.log(navigation);
  return (
    <TouchableOpacity style={{width:'100%',height:40,marginLeft:10,backgroundColor:AppColors.offwhite}} onPress={() => navigation.goBack()}>
        <Image
          source={AppImage.leftarrow}
          style={styles.arrow}
        />
        </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    marginTop: 20,
  },
 
    arrow: {
        width: 17,
        height: 15,
        //  marginRight: 17,
        resizeMode: 'contain', 
        marginTop:20
      },

});

export default BackButton;
