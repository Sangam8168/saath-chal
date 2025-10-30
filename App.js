import React from "react";
import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";


export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Saath Chal
      </Text>
      <Text>Find your perfect walking companion 👣</Text>
      <StatusBar style="auto" />
    </View>
  );
}
