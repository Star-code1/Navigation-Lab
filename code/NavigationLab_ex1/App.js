import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ColorScreen from "./screens/ColorScreen"
import ProductScreen from "./screens/ProductScreen"

export default function App() {

  const Stack = createStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Product">
        <Stack.Screen name="Product" component={ProductScreen} options={{ title: "Điện thoại" }}/>
        <Stack.Screen name="Color" component={ColorScreen} options={{ title: "Chọn màu" }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

