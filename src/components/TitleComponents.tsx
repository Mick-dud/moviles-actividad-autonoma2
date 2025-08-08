import React from 'react'
import { StyleSheet, Text, TextInput, useWindowDimensions } from 'react-native';
import { SECUNDARY_COLOR } from '../commons/constants';

interface Props {
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
}

export const InputComponent = ({ value, onChangeText, placeholder }: Props) => {
    return (
        <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            keyboardType="numeric"
        />
    );
};

export const styles = StyleSheet.create({
    title: {
        color: SECUNDARY_COLOR,
        fontSize: 35,
        fontWeight: 'bold',
        paddingHorizontal: 30,
        paddingVertical: 27,
        alignSelf: 'center'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginVertical: 10,
        width: '100%',
        borderRadius: 5,
    },
});
