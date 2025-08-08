import React from 'react'
import { Image, Text, View } from 'react-native'
import { styles } from '../../theme/appThemes'
import { ButtonComponent } from '../components/ButtonComponent'


export const ScreenOne = ({ navigation }: any) => {
    return (
        
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenido</Text>
            <Image
                source={{ uri: 'https://tripetto.com/images/alternatives/wpforms.png' }}
                style={styles.image}
            />
            <ButtonComponent
                textButton="Acceder"
                handlePress={() => navigation.navigate('ScreenTwo')} 
            />
        </View>
    )
}
