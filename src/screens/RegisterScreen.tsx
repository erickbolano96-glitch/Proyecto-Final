import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export const RegisterScreen = () => {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Únete a BurgerHouse</Text>
            <View style={styles.formContainer}>
        <TextInput
            placeholder="Nombre completo"
            style={styles.input}
            value={name}
            onChangeText={setName}
        />

        <TextInput
            placeholder="Correo"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
        />

        <TextInput
            placeholder="Contraseña"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
        />

        <TextInput
            placeholder="Confirmar contraseña"
            secureTextEntry
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
        />

        <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>

        </View>
    </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#eaf2f8",
        justifyContent: "center",
        padding: 20,
    },
    header: {
        position: "absolute",
        top: 60,
        alignSelf: "center",
        fontSize: 26,
        fontWeight: "bold",
        color: "#2c3e50",
    },
    formContainer: {
        backgroundColor: "#ffffff",
        padding: 25,
        borderRadius: 20,
        elevation: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#bbb",
        borderRadius: 12,
        padding: 12,
        marginBottom: 15,
    },
    button: {
        backgroundColor: "#c0392b",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
},
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
},
});
