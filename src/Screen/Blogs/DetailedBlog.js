import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import AppImage from '../../Constant/AppImage';
import AppFonts from '../../Constant/AppFonts';
import AppColors from '../../Constant/AppColors';
import BottomTab from '../../Components/BottomTab';

const DetailedBlog = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.logoIcon} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.blogContainer}>
          <Image source={AppImage.Blog2} style={styles.blogImage} />

          <Text style={styles.dateText}>Jan 12, 2024.</Text>

          <Text style={styles.blogTitle}>
            Electrifying Travel: The UAE's Shift to Sustainable Rental Cars
          </Text>

          <Text style={styles.blogText}>
            In the dynamic landscape of the United Arab Emirates (UAE), the
            choice to rent an electric vehicle (EV) is gaining momentum,
            offering an array of advantages beyond traditional car rentals. One
            notable benefit is the economic advantage, as EVs prove to be a
            cost-effective alternative with the UAE's well-established charging
            infrastructure providing a conducive environment for green travel.
            The commitment to sustainability, exemplified by initiatives like
            the Dubai Clean Energy Strategy 2050, aligns seamlessly with the
            growing preference for eco-friendly transportation.
          </Text>

          <Text style={styles.blogText}>
            Adding to the appeal of electric vehicle rentals in the UAE is the
            nation's dedication to technological innovation. With an array of
            cutting-edge EV models available for rent , drivers can experience
            the latest in automotive advancements, contributing to the UAE's
            image as a hub for futuristic and sustainable technologies. This
            commitment to progress extends to the convenience of travel, thanks
            to the comprehensive charging infrastructure that allows seamless
            exploration of the country without range limitations.
          </Text>
          <Text style={styles.blogText}>
            One notable player in the UAE's electric vehicle rental scene
            is Rabdan One—the only EV made locally and an extended-range vehicle
            that perfectly encapsulates the essence of elegant, sustainable and
            convenient travel.
          </Text>
          <Text style={styles.blogText}>
            Adding to the appeal of electric vehicle rentals in the UAE is the
            With its advanced technology, top-notch safety systems, and extended range capabilities, Rabdan One ensures a seamless and eco-conscious
             driving experience, aligning with the UAE's vision for a greener and technologically progressive future.
          </Text>
          <Text style={styles.blogText}>
          As more individuals embrace the advantages of electric vehicle rentals, Rabdan One stands out as a compelling 
          choice for those seeking both sustainability and extended range in their rental experience.
          </Text>
        </View>
      </ScrollView>

      <BottomTab isSelectedTitle="Home" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    backgroundColor: '#f4f4f4',
    paddingBottom: 90,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal:29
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
  logoIcon: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  blogContainer: {
    backgroundColor: 'white',
    borderColor: '#E7E7E9',
    borderRadius: 10,
    elevation: 1,
    paddingBottom: 10,
    paddingHorizontal: 10,
    marginHorizontal:20
  },
  blogImage: {
    height: 156,
    width: '95%',
    alignSelf: 'center',
    resizeMode: 'stretch',
    marginTop: 20,
  },
  dateText: {
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
    color: AppColors.Tab,
    marginTop: 9,
    marginLeft:10
  },
  blogTitle: {
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 12,
    color: AppColors.Tab,
    marginVertical: 10,
    marginHorizontal: 10,
  },
  contactInfo: {
    fontFamily: AppFonts.RubikSemiBold,
    fontSize: 12,
    color: AppColors.Tab,
    marginHorizontal: 10,
  },
  blogText: {
    fontFamily: AppFonts.RubikMedium,
    fontSize: 12,
    color: AppColors.Tab,
    marginHorizontal: 10,
    marginTop: 10,
    lineHeight: 18,
  },
});

export default DetailedBlog