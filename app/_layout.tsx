import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
   <Stack initialRouteName="(tabs)"> 
    
    <Stack.Screen name="(tabs)" options={{headerShown:true}}
    />
    <Stack.Screen
      name="index"
      options={{
        headerTitle: "Home Page",
        headerStyle: { backgroundColor: "skyblue" },
        headerTintColor: "white",
        headerTitleStyle: { fontSize: 25, fontWeight: "bold" }
      }}
    />
    <Stack.Screen
      name="about"
      options={{
        headerTitle: "About Page",
        headerStyle: { backgroundColor: "orange" },
        headerTintColor: "white",
        headerTitleStyle: { fontSize: 25, fontWeight: "bold" }
      }}
    />
    <Stack.Screen
      name="contact"
      options={{
        headerTitle: "Contact Page",
        headerStyle: { backgroundColor: "green" },
        headerTintColor: "white",
        headerTitleStyle: { fontSize: 25, fontWeight: "bold" }
      }} />
     
  </Stack>);
}
