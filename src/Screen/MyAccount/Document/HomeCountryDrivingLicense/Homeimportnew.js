import React, { useState, useEffect } from 'react'
import { Image, Text, View, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'
import DocumentScanner from 'react-native-document-scanner-plugin'
import AppFonts from '../../../../Constant/AppFonts'
import AppColors from '../../../../Constant/AppColors'
import AppImage from '../../../../Constant/AppImage'

export default ({navigation}) => {
  const [scannedImage, setScannedImage] = useState(null);
  const [imageName, setImageName] = useState('');
  const [isScanning, setIsScanning] = useState(true); // State to track scanning status

  const scanDocument = async () => {
    try {
      // Start the document scanner
      const { scannedImages } = await DocumentScanner.scanDocument()
  
      // Get back an array with scanned image file paths
      if (scannedImages.length > 0) {
        // Set the image src
        setScannedImage(scannedImages[0]);
        
        // Extract image name from the file path
        const filePath = scannedImages[0];
        const name = filePath.substring(filePath.lastIndexOf('/') + 1);
        setImageName(name);
      }
    } catch (error) {
      console.error('Error scanning document:', error);
    } finally {
      setIsScanning(false); // Set scanning to false after scan is complete
    }
  }

  useEffect(() => {
    // Call scanDocument on load
    scanDocument()
  }, []);

  // Conditional rendering based on scanning status
  if (isScanning) {
    return null;  // Return null to render nothing until scanning is done
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={AppImage.back} style={styles.icon} />
        </TouchableOpacity>

        <Image source={AppImage.autostradlogo} style={styles.iconn} />
        <Image source={AppImage.homemessage} style={styles.iconm} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{flex: 1}}>
          {/* Content specific to Daily Rental tab */}
          <View style={styles.inputContainer}>
            <Text style={styles.headerText}>Home Country Driving License</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}> {imageName}</Text>
            </TouchableOpacity>

            <View style={{flexDirection:"row",alignItems:"center"}}  >
              <View style={{flex:1}}>
                <Text style={styles.label}>Issue Date</Text>
                <TouchableOpacity style={styles.button}>
                  <Text style={styles.buttonText}>24/08/2022</Text>
                </TouchableOpacity>
              </View>
              <View style={{flex:1,marginLeft:10}}>
                <Text style={styles.label}>Expiry Date</Text>
                <TouchableOpacity style={styles.button}>
                  <Text style={styles.buttonText}>24/08/2022</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity onPress={()=>navigation.goBack()}
            style={[styles.button,{alignSelf:"center",width:170,alignItems:"center",backgroundColor:AppColors.lightblue,borderWidth:0}]}>
              <Text style={[styles.buttonText,{fontFamily:AppFonts.RubikSemiBold,color:AppColors.white}]}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Evenly distribute space between elements
    height: 56, // Height of the header
    backgroundColor: '#fff', // Background color of the header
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

  headerText: {
    fontSize: 14,
    fontFamily: AppFonts.RubikMedium,
    textAlign: 'center',
    marginVertical: 5,
    color: AppColors.blue,
  },
  tabContainer: {
    flexDirection: 'row',

    marginBottom: 16,
    backgroundColor: AppColors.Blue,
    borderRadius: 36,
    height: 40,
    alignItems: 'center',
  },
  tabContainert: {
    flexDirection: 'row',

    marginBottom: 16,
    backgroundColor: AppColors.Blue,
    borderRadius: 50,
    height: 40,
    alignItems: 'center',
  },
  tabButtont: {
    flex: 1,
    margin: 10,

    alignItems: 'center',
    borderRadius: 25,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  tabButton: {
    flex: 1,
    margin: 10,

    alignItems: 'center',
    borderRadius: 25,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: AppColors.white,
    height: 30,
  },
  tabText: {
    color: AppColors.white,
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  activeTabText: {
    color: AppColors.Tab,
    fontSize: 12,
    fontFamily: AppFonts.RubikMedium,
  },
  inputContainer: {
    marginBottom: 5,
    // backgroundColor:AppColors.Blue,
   
    paddingHorizontal: 20,
    paddingVertical:30,
    marginTop:20

  },
  label: {
    fontSize: 10,
    color: AppColors.blue,
    fontFamily: AppFonts.RubikMedium,
    paddingLeft: 3,
  },
  input: {
    color: AppColors.Tab,

    fontSize: 12,
    fontFamily: AppFonts.RubikRegular,
    paddingVertical: 10,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateTimeInputContainer: {
    flex: 1,
    marginRight: 8,
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  dateTimeInputContainerr: {
    flex: 1,
    
    borderColor: AppColors.blue,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    marginHorizontal: 10,
    fontSize: 14,
  },
  button: {
    
    paddingVertical: 8,
    borderRadius: 25,
    paddingLeft:10,
    flex:1,
   borderColor:AppColors.blue,
   borderWidth:1,
   
    marginTop: 5,
    marginBottom: 10,
  },
  buttonText: {
    color: AppColors.Tab,
    fontSize: 12,
    fontFamily: AppFonts.RubikRegular,
  },
  iconn: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  subheader: {
    fontSize: 12,
    fontFamily: AppFonts.RubikSemiBold,
    color: AppColors.Tab,
    alignSelf: 'center',
    marginBottom: 5,
  },

  containerr: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop:5
  },
  toggleContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#003366', // Border color to match active state
    borderRadius: 25,
    overflow: 'hidden',
    width: 200, // Adjust width as needed
    backgroundColor: '#003366',
    padding: 3,
    height: 30,
    // Background color for the entire toggle
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#003366', // Default background color (same as container)
  },
  activeButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    // Active button background color
  },
  toggleText: {
    fontSize: 10,
    color: '#fff', // Default text color (white)
    fontFamily: AppFonts.RubikBold,
  },
  activeText: {
    color: AppColors.Blue,
    fontSize: 10,
    fontFamily: AppFonts.RubikBold,
  },
});
