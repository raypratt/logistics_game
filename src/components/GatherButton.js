import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { STONE_AGE_RESOURCES } from '../constants/stoneAge';

export const GatherButton = ({ resourceId, isActive, onPress, disabled }) => {
  const resource = STONE_AGE_RESOURCES[resourceId];

  if (!resource) return null;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isActive && styles.buttonActive,
        disabled && styles.buttonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.icon}>{resource.icon}</Text>
      <Text style={[styles.text, isActive && styles.textActive]}>
        {isActive ? `Gathering ${resource.name}` : `Gather ${resource.name}`}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
    marginHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: {
    backgroundColor: '#FF9800',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  icon: {
    fontSize: 20,
    marginRight: 8,
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textActive: {
    color: 'white',
  },
});
