import * as React from 'react';
import { Text, View, Button, FlatList, TextInput, Alert, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// --- Home Screen ---
function HomeScreen({ navigation }) {
  const DATA = [
    { id: '1', title: '🍎 Sản phẩm Apple' },
    { id: '2', title: '📱 Điện thoại Android' },
    { id: '3', title: '💻 Laptop Gaming' },
  ];

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#f0f8ff' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#1e90ff' }}>
        Danh sách sản phẩm
      </Text>
      <FlatList
        data={DATA}
        renderItem={({ item }) => (
          <Text
            style={{
              fontSize: 18,
              marginVertical: 8,
              backgroundColor: '#fff',
              padding: 10,
              borderRadius: 8,
              elevation: 2,
            }}
            onPress={() => navigation.navigate('Details', { name: item.title })}
          >
            {item.title}
          </Text>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

// --- Details Screen ---
function DetailsScreen({ route }) {
  const { name } = route.params;
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ffe4e1' }}>
      <Text style={{ fontSize: 22, color: '#d2691e' }}>Chi tiết sản phẩm</Text>
      <Text style={{ fontSize: 20, marginTop: 10 }}>{name}</Text>
    </View>
  );
}

// --- Search Screen ---
function SearchScreen() {
  const [keyword, setKeyword] = React.useState('');

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fafad2' }}>
      <Text style={{ fontSize: 22, marginBottom: 20, color: '#556b2f' }}>Tìm kiếm sản phẩm</Text>
      <TextInput
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Nhập từ khóa..."
        style={{
          borderWidth: 1,
          borderColor: '#999',
          paddingHorizontal: 10,
          height: 45,
          marginBottom: 15,
          borderRadius: 8,
          backgroundColor: '#fff',
        }}
      />
      <Button title="Tìm kiếm" color="#6a5acd" />
    </View>
  );
}

// --- Profile Screen ---
function ProfileScreen() {
  const user = {
    name: 'Nguyen Van A',
    avatar: 'https://vietnamme.vn/wp-content/uploads/2023/04/doi-ngu-1.jpg',
    email: 'nguyenvana@example.com',
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5' }}>
      <Image
        source={{ uri: user.avatar }}
        style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 15 }}
      />
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#2f4f4f' }}>{user.name}</Text>
      <Text style={{ fontSize: 18, color: '#696969', marginTop: 8 }}>{user.email}</Text>
    </View>
  );
}

const HomeStack = createNativeStackNavigator();
function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen name="Details" component={DetailsScreen} options={{ headerShown: true, title: 'Chi tiết' }} />
    </HomeStack.Navigator>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: '#e6e6fa' },
          tabBarIcon: ({ color, size, focused }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Search') {
              iconName = focused ? 'search' : 'search-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#ff4500',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeStackScreen} />
        <Tab.Screen name="Search" component={SearchScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
