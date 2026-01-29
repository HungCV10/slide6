import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import Home from './Home'
import Detail from './Detail'

//Khởi tạo stack native navigator
const Stack = createNativeStackNavigator()
const StackNav = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name='Home' component={Home}></Stack.Screen>
            <Stack.Screen name='Detail' component={Detail}></Stack.Screen>
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default StackNav