import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { STONE_AGE_BUILDINGS } from '../constants/stoneAge';
import { useGameStore } from '../game/gameState';

export const BuildingButton = ({ buildingId, onPress }) => {
  const building = STONE_AGE_BUILDINGS[buildingId];
  const resources = useGameStore((state) => state.resources);
  const buildings = useGameStore((state) => state.buildings);

  if (!building) return null;

  const isBuilt = buildings[buildingId];
  const canAfford = Object.entries(building.cost).every(
    ([resource, amount]) => resources[resource] >= amount
  );

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isBuilt && styles.containerBuilt,
        !canAfford && !isBuilt && styles.containerDisabled,
      ]}
      onPress={onPress}
      disabled={isBuilt || !canAfford}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{building.icon}</Text>
        <Text style={styles.name}>{building.name}</Text>
        {isBuilt && <Text style={styles.builtBadge}>✓</Text>}
      </View>

      <Text style={styles.description}>{building.description}</Text>

      <View style={styles.cost}>
        {Object.entries(building.cost).map(([resource, amount]) => (
          <Text
            key={resource}
            style={[
              styles.costItem,
              resources[resource] >= amount && styles.costItemAffordable,
            ]}
          >
            {resource}: {amount}
          </Text>
        ))}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  containerBuilt: {
    backgroundColor: '#e8f5e9',
    borderColor: '#4CAF50',
  },
  containerDisabled: {
    opacity: 0.6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 24,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  builtBadge: {
    fontSize: 20,
    color: '#4CAF50',
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  cost: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  costItem: {
    fontSize: 11,
    color: '#f44336',
    marginRight: 12,
  },
  costItemAffordable: {
    color: '#4CAF50',
  },
});
