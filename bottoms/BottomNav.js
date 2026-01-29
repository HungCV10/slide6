import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import HomeScreen from './HomeScreen'
import DetailScreen from './DetailScreen'
import CardScreen from './CardScreen'
import { Ionicons } from '@expo/vector-icons'

const Tab = createBottomTabNavigator()
const icons = {
    HomeScreen: ['add-circle-outline', 'add-circle-outline'],
    DetailScreen: ['home-outline', 'home'],
    CardScreen: ['archive-outline', 'archive']
}

const BottomNav = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    tabBarIcon: ({ focused, size, color }) => {
                        const [off, on] = icons[route.name];
                        return <Ionicons name={focused ? on : off} size={size} color={color}></Ionicons>
                    },
                    tabBarActiveTintColor: "red",
                    tabBarInactiveTintColor: "gray"
                })}
            >
                <Tab.Screen name='HomeScreen' component={HomeScreen}></Tab.Screen>
                <Tab.Screen name='DetailScreen' component={DetailScreen}></Tab.Screen>
                <Tab.Screen name='CardScreen' component={CardScreen}></Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default BottomNav