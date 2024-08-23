import React, { useState, useEffect } from 'react'
import { Image, Text, View } from 'react-native'
import DocumentScanner from 'react-native-document-scanner-plugin'

export default () => {
  const [scannedImage, setScannedImage] = useState(null);
  const [imageName, setImageName] = useState('');

  const scanDocument = async () => {
    try {
      // start the document scanner
      const { scannedImages } = await DocumentScanner.scanDocument()
  
      // get back an array with scanned image file paths
      if (scannedImages.length > 0) {
        // set the image src
        setScannedImage(scannedImages[0])
        
        // extract image name from the file path
        const filePath = scannedImages[0];
        const name = filePath.substring(filePath.lastIndexOf('/') + 1);
        setImageName(name);
      }
    } catch (error) {
      console.error('Error scanning document:', error);
    }
  }

  useEffect(() => {
    // call scanDocument on load
    scanDocument()
  }, []);

  return (
    <View>
      {scannedImage && (
        <Image
          resizeMode="contain"
          style={{ width: '100%', height: '50%' }}
          source={{ uri: scannedImage }}
        />
      )}
      {imageName && (
        <Text style={{ textAlign: 'center', marginTop: 10 }}>
          Image Name: {imageName}
        </Text>
      )}
    </View>
  )
}
