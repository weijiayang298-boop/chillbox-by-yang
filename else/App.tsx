import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

import { InventoryScreen } from './src/screens/InventoryScreen';
import { RecipeDiscoveryScreen } from './src/screens/RecipeDiscoveryScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { AddIngredientScreen } from './src/screens/AddIngredientScreen';
import { useInventoryStore } from './src/store/inventoryStore';

const Tab = createBottomTabNavigator();

const AddIngredientButton = ({ navigation }: any) => {
  return (
    <View
      style={{
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      }}
    >
      <Text style={{ fontSize: 28, color: '#FFFFFF', fontWeight: '700' }}>
        +
      </Text>
    </View>
  );
};

export default function App() {
  const { loadIngredients } = useInventoryStore();

  useEffect(() => {
    loadIngredients();
  }, [loadIngredients]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#3B82F6',
            tabBarInactiveTintColor: '#9CA3AF',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopColor: '#E5E7EB',
              borderTopWidth: 1,
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '500',
              marginTop: 4,
            },
          }}
        >
          <Tab.Screen
            name="Inventory"
            component={InventoryScreen}
            options={{
              title: '库存',
              tabBarLabel: '库存',
              tabBarIcon: ({ focused }) => (
                <Text style={{ fontSize: 20 }}>
                  {focused ? '🥘' : '🥘'}
                </Text>
              ),
            }}
          />

          <Tab.Screen
            name="AddIngredient"
            component={AddIngredientScreen}
            options={{
              title: '添加食材',
              tabBarLabel: '',
              tabBarIcon: ({ focused }: { focused: boolean }) => (
                <View style={{ marginBottom: 6 }}>
                  <AddIngredientButton navigation={undefined} />
                </View>
              ),
            }}
            listeners={({ navigation }) => ({
              tabPress: (e) => {
                e.preventDefault();
              },
            })}
          />

          <Tab.Screen
            name="RecipeDiscovery"
            component={RecipeDiscoveryScreen}
            options={{
              title: '食谱',
              tabBarLabel: '食谱',
              tabBarIcon: ({ focused }) => (
                <Text style={{ fontSize: 20 }}>
                  {focused ? '📖' : '📖'}
                </Text>
              ),
            }}
          />

          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: '设置',
              tabBarLabel: '设置',
              tabBarIcon: ({ focused }) => (
                <Text style={{ fontSize: 20 }}>
                  {focused ? '⚙️' : '⚙️'}
                </Text>
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
