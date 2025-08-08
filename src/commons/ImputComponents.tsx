import React from 'react';
import { StyleSheet, TextInput, TextInputProps, TextStyle } from 'react-native';

interface Props extends TextInputProps {
    inputStyle?: TextStyle; 
}

export const InputComponent = ({ inputStyle, ...props }: Props) => {
    return (
        <TextInput
            {...props}
            style={[styles.input, inputStyle]}
            keyboardType="numeric"
            placeholderTextColor="#999"
        />
    );
};

const styles = StyleSheet.create({
    input: {
        backgroundColor: '#f2f2f2',
        padding: 12,
        borderRadius: 10,
        fontSize: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ccc',
        color: '#333',
    },
});