// Paraspreet Singh - 991799793

// imports
import React, { useState, createContext, useContext, useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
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

// home screen
const HomeScreen = ({ navigation }) => {
  const { updateStats } = useContext(StatisticsContext);
  const [number, setNumber] = useState('...');

  useFocusEffect(
    useCallback(() => {
      setNumber('...');
    }, [])
  );

  const generateNumber = () => {
    const num = Math.floor(Math.random() * 9) + 1;
    setNumber(num.toString());
    updateStats(num);
  };

  return (
    <View>
      <Text>{number}</Text>

      <TouchableOpacity onPress={generateNumber}>
        <Text>Generate</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Statistics')}>
        <Text>View Statistics</Text>
      </TouchableOpacity>
    </View>
  );
};

// statistics screen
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