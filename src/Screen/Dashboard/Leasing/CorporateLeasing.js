import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppImage from '../../../Constant/AppImage'
import CustomeHeaderBack from '../../../Components/CustomeHeaderBack'
import AppColors from '../../../Constant/AppColors'



const data=[
  {
    id: '1',
    title: "Who is it right for?",
    discription1:'At Autostrad Rent A Car we make leasing as easy as we can with minimal paperwork. After receiving an initial sales inquiry, we set up a meeting to assess your requirements and understand any further needs that you may have as we believe in providing tailor-made solutions to suit our client’s needs. Based on this we then present to you a solution proposal. Upon agreement to this proposal, we only require a few documents',
    list: [
      'A valid trade license copy',
      'A valid tax certificate copy',
      'A valid copy of passport, VISA, EID of the authorized signatory and his power of attorney'
    ],
    discription2:'The above is then submitted for document verification and approval. Once cleared, all we require is a signature from the Hirer on the VLC (Vehicle Leasing Contract) and you’re good to go!',
    discription3:'The above is then submitted for document verification and approval. Once cleared, all we require is a signature from the Hirer on the VLC (Vehicle Leasing Contract) and you’re good to go!'

  }]
  



const CorporateLeasing = () => {

  return (
    <View>
      <CustomeHeaderBack
        backgroundColor={AppColors.white}
        title={''}
        titleColor={AppColors.white}
        titlestyle={{ fontWeight: '600', fontSize: 16 }}
        rightBtn={
          <TouchableOpacity>
            <Image
              source={AppImage.Language}
              style={{ height: 15, width: 17, marginRight: 10, tintColor: AppColors.shineblue }}
            />
          </TouchableOpacity>
        }
      />
      <View>
        <Text>CORPORATE LEASING & FLEET MANAGEMENT</Text>
      </View>
      

    </View>
  )
}

export default CorporateLeasing

const styles = StyleSheet.create({})