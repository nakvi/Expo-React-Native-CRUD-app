import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';
import api from '@/utils/api';

const Card = ({name,email,id,onDelete}:{name:string,email:string,id:string,onDelete:()=>void}) => {
      const router = useRouter();
      const handleDelete= async ()=>{
        try {
          await api.delete(`users/${id}`);
            onDelete();
        } catch (error) {
          console.error("Error deleting user:", error);
        }
      }

  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}><Text style={styles.buttonText} onPress={()=>router.navigate({
        pathname:"/add-edit-page",
        params:{
            type:"Edit",
            name,
            email,
            id,
        }
    })}>Edit</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button}><Text style={styles.buttonText} onPress={handleDelete}>Delete</Text></TouchableOpacity>
      </View>
    </View>
  )
}
const styles =StyleSheet.create({
  card:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    backgroundColor:'#fff',
    paddingHorizontal:20,
    paddingVertical:25,
    borderRadius:10,
    elevation:5,
  },
  name:{
    fontSize:18,
    fontWeight:'bold',
    color:'#333',
    textAlign:'left',
  },
  email:{
    fontSize:16,
    color:'#666',
    textAlign:'left',
  },
  button:{
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#7c7c7cff',
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:10,
  },
  buttonText:{
    fontSize:16,
    color:'#000307ff',
  },
  buttonContainer:{
    flexDirection:'row',
   gap:5,
  }
});

export default Card