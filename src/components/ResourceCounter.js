import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { STONE_AGE_RESOURCES } from '../constants/stoneAge';

export const ResourceCounter = ({ resourceId, amount }) => {
  const resource = STONE_AGE_RESOURCES[resourceId];

  if (!resource) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{resource.icon}</Text>
      <View style={styles.textContainer}>
        <Text style={styles.name}>{resource.name}</Text>
        <Text style={styles.amount}>{Math.floor(amount)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 10,
    marginVertical: 4,
    marginHorizontal: 8,
    borderRadius: 8,
    minWidth: 120,
  },
  icon: {
    fontSize: 24,
    marginRight: 8,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 12,
    color: '#666',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});
