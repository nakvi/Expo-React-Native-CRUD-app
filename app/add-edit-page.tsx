import ButtonComponent from '@/components/buttton';
import Card from '@/components/card';
import Input from '@/components/input';
import api from '@/utils/api';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from "react-native";

export default function Page() {
    const params = useLocalSearchParams();
    const [name, setName] = useState(params.name || '');
    const [email, setEmail] = useState(params.email || '');

    const handleSave = async () => {
        // Handle save logic here
        if (!name || !email) {
            alert("Please fill all fields");
            return;
        }
        try {
            if (params.id) {
                const response = await api.put(`users/${params.id}`, {
                    name,
                    email,
                });
            } else {
                const response = await api.post("users", {
                    name,
                    email,
                });
            }
            router.navigate("/");

        } catch (error) {
            console.error("Error saving user:", error);
        }
    };

    return (
        <View style={styles.container} >
            <Text style={[styles.title, { textAlign: "center" }]}>CRUD APP</Text>
            <Text style={styles.title}>{params.type} User</Text>
            <View style={styles.inputContainer}>
                <Input title="Name" placeholder="Enter your name" value={name as string} onChangeText={(value: string) => setName(value)} />
                <Input title="Email" placeholder="Enter your email" value={email as string} onChangeText={(value: string) => setEmail(value)} />
                <ButtonComponent title="Save" onPress={handleSave} />

            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 20,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
        textAlign: "left"
    },
    inputContainer: {
        marginTop: 20,
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        elevation: 5,
        minHeight: 250,
    }
});