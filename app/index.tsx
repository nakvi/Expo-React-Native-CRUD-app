import { useRouter } from 'expo-router';
import ButtonComponent from '@/components/buttton';
import Card from '@/components/card';
import Input from '@/components/input';
import { useEffect, useState } from 'react';
import {StyleSheet, Text, View } from "react-native";
import api from '@/utils/api';

export default function Index() {
  const [users, setUser] = useState([]);
    const router = useRouter();

    const fetchUser = async () => {
      try{

        const response = await api.get("users");
        setUser(response.data);
      }catch(error){
        console.error("Error fetching user:", error);
      }
    };
    useEffect(() => {
      fetchUser();
    }, []);

  return (
    <View style={styles.container} >
      <Text style={[styles.title,{textAlign:"center"}]}>CRUD APP</Text>
      <Text style={styles.title}>User</Text>
      {
        users.map((user:any) => (
          <Card key={user.id} name={user.name} email={user.email} id={user?._id} onDelete={fetchUser}/>
        ))
      }
      <View style={styles.inputContainer}>
   
        <ButtonComponent title="Add User" onPress={() => router.navigate({
        pathname:"/add-edit-page",
        params:{
            type:"Add",
        }
    })} />
        </View>
    </View>
  );
}
const styles =StyleSheet.create({
  container: {
    flex: 1,
    marginTop:20,
    padding:20,
  },
  title:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:10,
    color:'#333',
    textAlign:"left"
  },
    inputContainer:{
    marginTop:20,
    backgroundColor:'#fff',
    padding:15,
    borderRadius:10,
    elevation:5,
    minHeight:250,
  }
});