import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react'

export default function ColorScreen (){

  useEffect(()=>{
    
  })

  return(
    <ScrollView style = {styles.container}>
      <View style = {{flexDirection : 'row'}}>
      <Image
        source={{ uri: 'https://cdn2.cellphones.com.vn/x/media/catalog/product/d/e/den-1_1.png?_gl=1*4h6il6*_gcl_aw*R0NMLjE3NTg4MTU1NTguQ2owS0NRancwTlBHQmhDREFSSXNBR0F6cHAxc2pNOVVqYkRDcWtua2Npd0w1MW95RHppbnJrb0lzaWlxQTBnaW9Selg1S1czQjNudDU5RWFBazJ0RUFMd193Y0I.*_gcl_au*MTQzOTQ2NTkzLjE3NTUzMTg1ODY.*_ga*MjA2Njc2MDE1Ny4xNjk3NjI0NTEw*_ga_QLK8WFHNK9*czE3NTg4NDY4ODMkbzE3OCRnMCR0MTc1ODg0Njg4NCRqNTkkbDAkaDMxMzI5NjgzNg..' }}
        style={styles.image} 
      />
        <Text style = {styles.title} >Tên Điện thoại </Text>
      </View>
      <View style = {styles.colorPicker}>
        <Text style = {{textAlign : 'center', marginTop : 10}}>Chọn 1 màu bên dưới</Text>
        <TouchableOpacity style = {[styles.colorBtn, {backgroundColor: 'cyan'}]}></TouchableOpacity>
        <TouchableOpacity style = {[styles.colorBtn, {backgroundColor: 'red'}]}></TouchableOpacity>
        <TouchableOpacity style = {[styles.colorBtn, {backgroundColor: 'black'}]}></TouchableOpacity>
        <TouchableOpacity style = {[styles.colorBtn, {backgroundColor: 'blue'}]}></TouchableOpacity>
      </View>
      <TouchableOpacity style = {styles.doneBtn}>
        <Text style = {styles.doneText}>XONG></Text>
      </TouchableOpacity>
    </ScrollView>
  )
}
const styles = StyleSheet.create({
  container:{
    backgroundColor : '#fff',  
  },
  colorBtn :{
    width : 50,
    height: 50,
    borderRadius: 10,
    margin : 10
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'cover',
  },
  title:{
    margin: 10,
  },
  colorPicker: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%'
  },
  doneBtn:{
    width: 300,
    height: 30,
    textAlign: 'center',
    borderRadius : 10,
    margin : 'auto',
    backgroundColor: 'blue',
    justifyContent : 'center'
  },
  doneText:{
    fontSize: 17,
    textAlign : 'center',
    color: 'white',
  },

})