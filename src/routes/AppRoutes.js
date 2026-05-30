import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import DetailScreen from "../screens/DetailScreen";
import TabRoutes from "./TabRoutes";

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Main"
        component={TabRoutes}
      />

      <Stack.Screen
        name="Details"
        component={DetailScreen}
      />
    </Stack.Navigator>
  );
}