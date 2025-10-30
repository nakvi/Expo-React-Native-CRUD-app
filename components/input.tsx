import { View, Text, StyleSheet, TextInput } from 'react-native'
import React from 'react'

const Input = ({title, placeholder,value,onChangeText}:{
    title:string, placeholder:string, value:string, onChangeText:(text:string) => void}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TextInput style={styles.input} placeholder={placeholder} value={value} onChangeText={onChangeText} />
    </View>
  )
}
const styles=StyleSheet.create({
    container:{
        marginBottom:10,
    },
    title:{
        fontSize:16,
        fontWeight:'bold',
        color:'#333',
        textAlign:'left',
        marginBottom:5,
    },
    input:{
        height:40,
        borderColor:'#ccc',
        borderWidth:1,
        borderRadius:5,
        paddingHorizontal:10,
        color:'#645f5fff',

    },
});
export default Input