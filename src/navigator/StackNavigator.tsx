import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { ScreenOne } from '../screen/ScreenOne';
import { ScreenTwo } from '../screen/ScreenTwo';
import { PRIMARY_COLOR } from '../commons/constants';

export const StackNavigator = () => {
    
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={{cardStyle:{backgroundColor: PRIMARY_COLOR}}}>
            <Stack.Screen name="ScreenOne" options={{headerShown:false}} component={ScreenOne} />
            < Stack.Screen name="ScreenTwo" options={{headerShown:false}} component={ScreenTwo} />           
        </Stack.Navigator>
    )
}