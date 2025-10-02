import * as React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

function HomeScreen() {
  return (
    <View style={[styles.container, { backgroundColor: '#E3F2FD' }]}>
      <Text style={styles.title}>🏠 Đây là màn hình Home</Text>
      <Text style={styles.subtitle}>Chào mừng bạn đến với ứng dụng!</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={[styles.container, { backgroundColor: '#FFF8E1' }]}>
      <Text style={styles.title}>👤 Thông tin User</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Tên: <Text style={styles.value}>Nguyễn Văn A</Text></Text>
        <Text style={styles.label}>Email: <Text style={styles.value}>user@example.com</Text></Text>
      </View>
    </View>
  );
}

function SettingsScreen() {
  const [isEnabled1, setIsEnabled1] = React.useState(false);
  const [isEnabled2, setIsEnabled2] = React.useState(true);

  return (
    <View style={[styles.container, { alignItems: 'stretch', backgroundColor: '#F3E5F5' }]}>
      <Text style={styles.title}>⚙️ Cài đặt</Text>

      <View style={styles.cardRow}>
        <Text style={styles.label}>Tùy chọn 1</Text>
        <Switch
          value={isEnabled1}
          onValueChange={() => setIsEnabled1(!isEnabled1)}
        />
      </View>

      <View style={styles.cardRow}>
        <Text style={styles.label}>Tùy chọn 2</Text>
        <Switch
          value={isEnabled2}
          onValueChange={() => setIsEnabled2(!isEnabled2)}
        />
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1976D2' },
          headerTintColor: '#fff',
          drawerActiveTintColor: '#1976D2',
          drawerLabelStyle: { fontSize: 16 },
        }}
      >
        <Drawer.Screen name="Home" component={HomeScreen} />
        <Drawer.Screen name="Profile" component={ProfileScreen} />
        <Drawer.Screen name="Settings" component={SettingsScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
  },
  card: {
    marginTop: 15,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 2,
  },
  label: {
    fontSize: 16,
  },
  value: {
    fontWeight: 'bold',
    color: '#1976D2',
  },
});
