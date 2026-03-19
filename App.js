// Paraspreet Singh - 991799793

// imports
import React, { useState, createContext, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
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
    <View style={styles.container}>
      <Text style={styles.display}>{number}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={generateNumber}>
          <Text style={styles.text}>Generate</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Statistics')}>
          <Text style={styles.text}>View Statistics</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// statistics screen
const StatisticsScreen = ({ navigation }) => {
  const { stats, clearStats } = useContext(StatisticsContext);

  const data = stats.map((count, index) => ({
    id: index.toString(),
    number: index + 1,
    count
  }));

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.stat}>
            Number {item.number}: {item.count} times
          </Text>
        )}
      />

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={clearStats}>
          <Text style={styles.text}>Clear Statistics</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.text}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// navigation
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <StatisticsProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#7f5539' },
            headerTintColor: '#fff'
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Random Number Generator' }}
          />
          <Stack.Screen
            name="Statistics"
            component={StatisticsScreen}
            options={{ title: 'Statistics' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </StatisticsProvider>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b08968',
    justifyContent: 'center',
    alignItems: 'center'
  },
  display: {
    fontSize: 60,
    color: '#fff',
    marginBottom: 40
  },
  row: {
    flexDirection: 'row',
    gap: 10
  },
  button: {
    backgroundColor: '#7f5539',
    padding: 10,
    borderRadius: 5
  },
  text: {
    color: '#fff'
  },
  stat: {
    color: '#fff',
    margin: 5
  }
});