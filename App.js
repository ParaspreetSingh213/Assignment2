// Paraspreet Singh - 991799793

// imports
import React, { createContext, useState } from 'react';
import { View, Text } from 'react-native';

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

// app
export default function App() {
  return (
    <StatisticsProvider>
      <View>
        <Text>App Started</Text>
      </View>
    </StatisticsProvider>
  );
}