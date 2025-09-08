import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const RootLayout =() =>{
    return(
        
        <Stack screenOptions={{headerShown:false} }>
            <Stack.Screen
            name="info"
            options={{
                headerTitle:"Info Page",
                headerStyle:{backgroundColor:"plum"},
                headerTintColor:"white",
                headerTitleStyle:{fontSize:25,fontWeight:"bold"}
            }}
            />
            <Stack.Screen
            name="about" />
            <Stack.Screen
            name="contact" />
            <Stack.Screen
            name="contact/details" options={{title:
"Details Page"
            }}/>
            <Stack.Screen 
            name="index" />
        </Stack>
    )
}

export default RootLayout;