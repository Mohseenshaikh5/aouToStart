// import { StyleSheet, Text, View,Image} from 'react-native'
// import React from 'react'
// import AppImage from '../Constant/AppImage'
// import AppColors from '../Constant/AppColors'


// const BottomTab = () => {
//   return (
//     <View style={{width:'100%',height:80,backgroundColor:'white',flexDirection:'row',paddingTop:10,position:'absolute',bottom:0}}>
//          <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//          <Image
//        source={AppImage.ourlocation}
//        style={{height:24,width:17,resizeMode:'contain',color:AppColors.Tab}}
//        />
//        <View style={styles.bottomtext}>
//         <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//         >Location</Text>
//        </View>
//        </View>
//        <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//          <Image
//        source={AppImage.Fleet}
//        style={{height:21,width:24,resizeMode:'contain',color:AppColors.Tab}}
//        />
//        <View style={styles.bottomtext}>
//         <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//         >Our Fleet</Text>
//        </View>
//        </View>
       
//        <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//        <View style={{height:60,width:60,backgroundColor:AppColors.Blue,justifyContent:'center',alignItems:'center',borderRadius:12}}>
//         <Image
//        source={AppImage.House}
//        style={{height:24,width:24,resizeMode:'contain',backgroundColor:'yellow'}}
//        />
//        <View style={styles.bottomtext}>
//         <Text style={{fontSize:12,fontWeight:500,color:AppColors.white}}
//         >Home</Text>
//        </View>
//        </View>
//        </View>
//        <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//        <Image
//        source={AppImage.Offers}
//        style={{height:24,width:24,resizeMode:'contain'}}
//        />
//        <View style={styles.bottomtext}>
//         <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//         >Offers</Text>
//        </View>
//        </View>
//        <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
//        <Image
//        source={AppImage.acc}
//        style={{height:24,width:17,resizeMode:'contain'}}
//        />
//        <View style={styles.bottomtext}>
//         <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
//         >My_Account</Text>
//        </View>
//        </View>
//     </View>
//   )
// }

// export default BottomTab

// const styles = StyleSheet.create({
//   bottomtext:{
//     // marginTop:5,
//     backgroundColor:'red'
//   }
// })
import { StyleSheet, Text, View,Image, FlatList} from 'react-native'
import React from 'react'
import AppImage from '../Constant/AppImage'
import AppColors from '../Constant/AppColors'
import { title } from 'process'


const BottomTab = () => {
  const Screen=[{
    title:'Location',
    image: AppImage.ourlocation,
    selected:false
  },
  {
    title:'Our Fleet',
    image: AppImage.Fleet,
    selected:false
  },
  {
    title:'Home',
    image: AppImage.Home,
    selected:true
  },
  {
    title:'Offers',
    image: AppImage.Offers,
    selected:false
  },
  {
    title:'My Account',
    image: AppImage.acc,
    selected:false
  }
]

  return (
    <View style={{width:'100%',height:80,backgroundColor:'white',flexDirection:'row',paddingTop:10,position:'absolute',bottom:0}}>
      <FlatList
      data={Screen}
      numColumns={5}
      renderItem={({item})=>{
        return(
         <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
          <View style={{width:'85%',height:60,backgroundColor:item?.selected?AppColors?.Blue:'white',alignItems:'center',justifyContent:'center',borderRadius:10}}>
         <Image
       source={item?.image}
       style={styles.icon}
       />
       <View style={styles.bottomtext}>
        {/* <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}} */}
         <Text style={{fontSize:12,fontWeight:500,color:item?.selected?AppColors?.white:'Tab'}}
        >{item?.title}
        </Text>
        </View>

       </View>
       </View>
        )}}
       />
      </View>
      )
    }
 
      // <FlatList
      // data={Screen}
      // renderItem={({item})=>{
      //   return(
      //    <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
      //    <Image
      //  source={AppImage.ourlocation}
      //  style={styles.icon}
      //  />
      //  <View style={styles.bottomtext}>
      //   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
      //   >Location</Text>
      //  </View>
      //  </View>
      //   )}}
      //  />
      //  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
      //    <Image
      //  source={AppImage.Fleet}
      //  style={{height:21,width:24,resizeMode:'contain',color:AppColors.Tab}}
      //  />
      //  <View style={styles.bottomtext}>
      //   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
      //   >Our Fleet</Text>
      //  </View>
      //  </View>
       
      //  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
      //  <View style={{height:60,width:60,backgroundColor:AppColors.Blue,justifyContent:'center',alignItems:'center',borderRadius:12}}>
      //   <Image
      //  source={AppImage.House}
      //  style={{height:24,width:24,resizeMode:'contain',backgroundColor:'yellow'}}
      //  />
      //  <View style={styles.bottomtext}>
      //   <Text style={{fontSize:12,fontWeight:500,color:AppColors.white}}
      //   >Home</Text>
      //  </View>
      //  </View>
      //  </View>
      //  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
      //  <Image
      //  source={AppImage.Offers}
      //  style={{height:24,width:24,resizeMode:'contain'}}
      //  />
      //  <View style={styles.bottomtext}>
      //   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
      //   >Offers</Text>
      //  </View>
      //  </View>
      //  <View style={{width:'20%',height:60,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
      //  <Image
      //  source={AppImage.acc}
      //  style={{height:24,width:17,resizeMode:'contain'}}
      //  />
      //  <View style={styles.bottomtext}>
      //   <Text style={{fontSize:12,fontWeight:500,color:AppColors.Tab}}
      //   >My_Account</Text>
      //  </View>
      //  </View>
    // </View>
    
  export default BottomTab

   const styles = StyleSheet.create({
  bottomtext:{
   
  },
  icon:{
    height:24,
    width:24,
    resizeMode:'contain',
    // color:AppColors.Tab
  
  }
})