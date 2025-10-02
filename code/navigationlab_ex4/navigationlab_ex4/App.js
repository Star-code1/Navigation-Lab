import * as React from 'react';
import { Text, View, FlatList, TouchableOpacity } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const products = [
  { id: '1', name: 'Sản phẩm 1', price: '100k' },
  { id: '2', name: 'Sản phẩm 2', price: '200k' },
  { id: '3', name: 'Sản phẩm 3', price: '300k' },
];

function ProductsScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 15,
              marginVertical: 8,
              backgroundColor: '#e6f0ff',
              borderRadius: 10,
              shadowColor: '#000',
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            onPress={() =>
              navigation.navigate('ProductDetails', { id: item.id })
            }
          >
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#003366' }}>
              {item.name}
            </Text>
            <Text style={{ color: '#555', marginTop: 4 }}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function FavoritesScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
      <Ionicons name="heart" size={40} color="red" />
      <Text style={{ marginTop: 10, fontSize: 16 }}>Danh sách sản phẩm đã lưu</Text>
    </View>
  );
}

function ProductDetailsScreen({ route }) {
  const { id } = route.params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text>Không tìm thấy sản phẩm!</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#003366' }}>
        {product.name}
      </Text>
      <Text style={{ fontSize: 20, marginTop: 10, color: '#0066cc' }}>
        {product.price}
      </Text>
      <Text style={{ marginTop: 20, fontSize: 16 }}>
        Chi tiết sản phẩm ID: {id}
      </Text>
    </View>
  );
}

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#003366' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#0066cc',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: '#f8f9fa', paddingBottom: 5, height: 60 },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Products') {
            iconName = 'list';
          } else if (route.name === 'Favorites') {
            iconName = 'heart';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Products" component={ProductsScreen} options={{ title: 'Sản phẩm' }} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Yêu thích' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer theme={{
      ...DefaultTheme,
      colors: { ...DefaultTheme.colors, background: '#fff' }
    }}>
      <Stack.Navigator>
        <Stack.Screen
          name="HomeTabs"
          component={HomeTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={{
            title: 'Chi tiết sản phẩm',
            headerStyle: { backgroundColor: '#003366' },
            headerTintColor: '#fff'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
