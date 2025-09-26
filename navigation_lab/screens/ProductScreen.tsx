import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react'


export default function ProductScreen ({navigation}){

  const [product,setProduct] = useState()
  const [selectedColor,setSelectedColor] = useState(null)
  const [loading,setLoading] = useState(true)

  useEffect (()=>{
    fetch("https://my.api.mockaroo.com/phone.json?key=505c23f0")
    .then(res => res.json())
    .then(data=>{
      setProduct(data);
      setLoading(false);
    })
  },[])

  if(loading){
    return <ActivityIndicator size="large" style={{ flex: 1 }} />
  }

  return(
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://cdn2.cellphones.com.vn/x/media/catalog/product/d/e/den-1_1.png?_gl=1*4h6il6*_gcl_aw*R0NMLjE3NTg4MTU1NTguQ2owS0NRancwTlBHQmhDREFSSXNBR0F6cHAxc2pNOVVqYkRDcWtua2Npd0w1MW95RHppbnJrb0lzaWlxQTBnaW9Selg1S1czQjNudDU5RWFBazJ0RUFMd193Y0I.*_gcl_au*MTQzOTQ2NTkzLjE3NTUzMTg1ODY.*_ga*MjA2Njc2MDE1Ny4xNjk3NjI0NTEw*_ga_QLK8WFHNK9*czE3NTg4NDY4ODMkbzE3OCRnMCR0MTc1ODg0Njg4NCRqNTkkbDAkaDMxMzI5NjgzNg..' }}
        style={styles.image} 
      />
      <Text style = {styles.title}>Tên Điện thoại </Text>
      <Text style = {styles.price}>Giá điện thoại</Text>
      <TouchableOpacity style = {styles.pickBtn} onPress = {()=>{navigation.navigate('Color')}} >
        <Text style = {styles.btnText}>Chọn màu></Text>
      </TouchableOpacity>
      <TouchableOpacity style = {styles.doneBtn}>
        <Text style = {styles.doneText}>CHỌN MUA></Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    backgroundColor : '#fff',  
  }
  ,
  image: {
    margin : 'auto',
    width: 300,
    height: 300,
    resizeMode: 'cover',
  },
  title:{
    margin: 10,
  },
  price:{
    margin: 10,
    fontWeight:'bold'
  },
  pickBtn:{
    width: 300,
    borderWidth:1,
    textAlign: 'center',
    borderRadius : 10,
    margin : 'auto',
    marginBottom: 10
  },
  btnText:{
    fontSize: 17,
    textAlign : 'center'
  },
  doneBtn:{
    width: 300,
    height: 30,
    textAlign: 'center',
    borderRadius : 10,
    margin : 'auto',
    backgroundColor: 'red',
    justifyContent : 'center'
  },
  doneText:{
    fontSize: 17,
    textAlign : 'center',
    color: 'white',
  },
});
