import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const ButtonComponent = ({title, onPress}: {title: string, onPress: () => void}) => {
  return (
    <TouchableOpacity onPress={onPress} style={{backgroundColor:'#7c7c7cff', paddingHorizontal:10, paddingVertical:5, borderRadius:10, alignItems:'center', marginTop:20}}>
      <Text>{title}</Text>
    </TouchableOpacity>
  )
}

export default ButtonComponent;