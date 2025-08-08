import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { styles } from '../../theme/appThemes';
import { ButtonComponent } from '../components/ButtonComponent';
import { InputComponent } from '../commons/ImputComponents';
import { INPUT_COLOR } from '../commons/constants';


export const ScreenTwo = ({ navigation }: any) => {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [resultado, setResultado] = useState('');

    const dividir = () => {
        const div1 = parseFloat(num1); //div1 = dividendo uno
        const div2 = parseFloat(num2); //div2 = dividendo dos

        //validaciones
        if (num1 === '' || num2 === '') {
            Alert.alert('Error', 'Por favor completa ambos campos.');
            return;
        }

        if (div1 === 0 && div2 === 0) {
            setResultado('INDETERMINACIÓN');
        } else if (div2 === 0) {
            setResultado('NO EXISTE DIVISIÓN PARA CERO');
        } else {
            setResultado((div1 / div2).toString());
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>División</Text>
            <InputComponent
                value={num1}
                onChangeText={setNum1}
                placeholder="Número 1"
                inputStyle={{ backgroundColor: '#fff', borderColor: INPUT_COLOR }}
            />
            <InputComponent value={num2} onChangeText={setNum2} placeholder="Número 2" />
            <ButtonComponent
                textButton="Dividir"
                handlePress={dividir}
            />

            <Text style={{ fontSize: 20, marginTop: 20 }}>{resultado}</Text>
            <ButtonComponent
                textButton="Retroceder"
                handlePress={() => navigation.navigate('ScreenOne')}
            />
        </View>
    );
};