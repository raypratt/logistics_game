import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useGameStore } from '../game/gameState';
import { useGameLoop } from '../game/useGameLoop';
import { ResourceCounter } from '../components/ResourceCounter';
import { GatherButton } from '../components/GatherButton';
import { BuildingButton } from '../components/BuildingButton';
import { STONE_AGE_BUILDINGS } from '../constants/stoneAge';

export const GameScreen = () => {
  // Initialize game loop
  useGameLoop();

  // Get game state
  const resources = useGameStore((state) => state.resources);
  const storage = useGameStore((state) => state.storage);
  const activeGathering = useGameStore((state) => state.activeGathering);
  const buildings = useGameStore((state) => state.buildings);
  const toggleGathering = useGameStore((state) => state.toggleGathering);
  const buildStructure = useGameStore((state) => state.buildStructure);
  const resetGame = useGameStore((state) => state.resetGame);

  // Available gathering resources (unlocked)
  const availableResources = ['sticks', 'stones'];
  if (buildings.campfire) {
    availableResources.push('flint');
  }
  if (buildings.hardenedTools) {
    availableResources.push('plantFiber');
  }
  if (buildings.kiln) {
    availableResources.push('clay');
  }

  // Available buildings to build (based on unlocks)
  const getAvailableBuildings = () => {
    const available = [];

    Object.entries(STONE_AGE_BUILDINGS).forEach(([id, building]) => {
      // Check unlock requirement
      if (!building.unlockRequirement) {
        available.push(id);
      } else if (building.unlockRequirement.building) {
        if (buildings[building.unlockRequirement.building]) {
          available.push(id);
        }
      }
    });

    return available;
  };

  const availableBuildings = getAvailableBuildings();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Stone Age</Text>
        <TouchableOpacity onPress={resetGame} style={styles.resetButton}>
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      {/* Storage Bar */}
      <View style={styles.storageContainer}>
        <Text style={styles.storageText}>
          Storage: {Math.floor(storage.current)} / {storage.max}
        </Text>
        <View style={styles.storageBar}>
          <View
            style={[
              styles.storageBarFill,
              {
                width: `${Math.min((storage.current / storage.max) * 100, 100)}%`,
              },
            ]}
          />
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Resources Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resources</Text>
          <View style={styles.resourceGrid}>
            {availableResources.map((resourceId) => (
              <ResourceCounter
                key={resourceId}
                resourceId={resourceId}
                amount={resources[resourceId]}
              />
            ))}
          </View>
        </View>

        {/* Gathering Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gather Resources</Text>
          {availableResources.map((resourceId) => (
            <GatherButton
              key={resourceId}
              resourceId={resourceId}
              isActive={activeGathering[resourceId]}
              onPress={() => toggleGathering(resourceId)}
            />
          ))}
        </View>

        {/* Buildings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buildings</Text>
          {availableBuildings.map((buildingId) => (
            <BuildingButton
              key={buildingId}
              buildingId={buildingId}
              onPress={() => buildStructure(buildingId)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#8B4513',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  resetButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  resetButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  storageContainer: {
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  storageText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  storageBar: {
    height: 20,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  storageBarFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  resourceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
