import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Import your screens
import WandererDashboard from "./pages/wanderer/WandererDashboard";
import WalkerDashboard from "./pages/walker/WalkerDashboard";
import RequestWalk from "./pages/wanderer/RequestWalk";
import ScheduleWalk from "./pages/wanderer/ScheduleWalk";
import WalkTracking from "./pages/walk/WalkTracking";
import WalkRating from "./pages/walk/WalkRating";


const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

export default function App() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="WandererDashboard"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="WandererDashboard" component={WandererDashboard} />
            <Stack.Screen name="WalkerDashboard" component={WalkerDashboard} />
            <Stack.Screen name="RequestWalk" component={RequestWalk} />
            <Stack.Screen name="ScheduleWalk" component={ScheduleWalk} />
            <Stack.Screen name="WalkTracking" component={WalkTracking} />
            <Stack.Screen name="WalkRating" component={WalkRating} />
            
          </Stack.Navigator>
        </NavigationContainer>

        <Toast />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
