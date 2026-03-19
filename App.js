// Paraspreet Singh - 991799793

// imports
import React, { createContext, useState } from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// context
const StatisticsContext = createContext(null);

const StatisticsProvider = ({ children }) => {
  const [stats, setStats] = useState(Array(9).fill(0));

  const updateStats = (num) => {
    const newStats = [...stats];
    newStats[num - 1]++;
    setStats(newStats);
  };

  const clearStats = () => {
    setStats(Array(9).fill(0));
  };

  return (
    <StatisticsContext.Provider value={{ stats, updateStats, clearStats }}>
      {children}
    </StatisticsContext.Provider>
  );
};

// screens
const HomeScreen = () => (
  <View><Text>Home</Text></View>
);

const StatisticsScreen = () => (
  <View><Text>Statistics</Text></View>
);

// navigation
const Stack = createNativeStackNavigator();

// app
export default function App() {
  return (
    <StatisticsProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Statistics" component={StatisticsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </StatisticsProvider>
  );
}