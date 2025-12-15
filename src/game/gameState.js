import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GAME_CONFIG } from '../constants/gameConfig';
import { STONE_AGE_BUILDINGS } from '../constants/stoneAge';

// Helper to calculate idle gains
const calculateIdleGains = (lastUpdate, gatheringRates) => {
  const now = Date.now();
  const secondsElapsed = (now - lastUpdate) / 1000;

  const gains = {};
  Object.entries(gatheringRates).forEach(([resource, rate]) => {
    gains[resource] = Math.floor(rate * secondsElapsed);
  });

  return gains;
};

// Main game state store
export const useGameStore = create((set, get) => ({
  // Core game state
  currentAge: GAME_CONFIG.AGES.STONE,
  lastUpdateTime: Date.now(),

  // Resources
  resources: {
    sticks: 0,
    stones: 0,
    flint: 0,
    plantFiber: 0,
    clay: 0,
    rope: 0,
    pottery: 0,
  },

  // Storage
  storage: {
    current: 0,
    max: GAME_CONFIG.STARTING_STORAGE,
  },

  // Buildings owned
  buildings: {},

  // Active gathering operations
  activeGathering: {
    sticks: false,
    stones: false,
    flint: false,
    plantFiber: false,
    clay: false,
  },

  // Map state
  map: {
    unlockedAreas: ['start'], // Initial starting area
    placedBuildings: [],
    connections: [], // Transport connections
  },

  // Gathering rates (resources per second)
  gatheringRates: {
    sticks: 0,
    stones: 0,
    flint: 0,
    plantFiber: 0,
    clay: 0,
  },

  // Actions
  toggleGathering: (resourceId) => {
    set((state) => {
      const isActive = state.activeGathering[resourceId];
      const newActiveGathering = { ...state.activeGathering };
      const newGatheringRates = { ...state.gatheringRates };

      if (isActive) {
        // Stop gathering
        newActiveGathering[resourceId] = false;
        newGatheringRates[resourceId] = 0;
      } else {
        // Start gathering
        newActiveGathering[resourceId] = true;

        // Calculate rate based on base rate and multipliers
        let rate = GAME_CONFIG.BASE_GATHERING_RATE[resourceId] || 0;

        // Apply building multipliers
        if (state.buildings.handAxe && resourceId === 'sticks') {
          rate *= STONE_AGE_BUILDINGS.handAxe.effect.multiplier;
        }
        if (state.buildings.hardenedTools &&
            (resourceId === 'sticks' || resourceId === 'stones')) {
          rate *= STONE_AGE_BUILDINGS.hardenedTools.effect.multiplier;
        }

        newGatheringRates[resourceId] = rate;
      }

      return {
        activeGathering: newActiveGathering,
        gatheringRates: newGatheringRates,
      };
    });
  },

  buildStructure: (buildingId) => {
    const building = STONE_AGE_BUILDINGS[buildingId];
    if (!building) return false;

    const state = get();

    // Check if already built
    if (state.buildings[buildingId]) return false;

    // Check if can afford
    const canAfford = Object.entries(building.cost).every(
      ([resource, amount]) => state.resources[resource] >= amount
    );

    if (!canAfford) return false;

    // Deduct costs and add building
    set((state) => {
      const newResources = { ...state.resources };
      Object.entries(building.cost).forEach(([resource, amount]) => {
        newResources[resource] -= amount;
      });

      const newBuildings = { ...state.buildings, [buildingId]: true };

      // Apply building effects
      let newStorage = { ...state.storage };
      if (building.effect.type === 'storage') {
        newStorage.max += building.effect.amount;
      }

      return {
        resources: newResources,
        buildings: newBuildings,
        storage: newStorage,
      };
    });

    return true;
  },

  updateGameState: () => {
    set((state) => {
      const now = Date.now();
      const deltaTime = (now - state.lastUpdateTime) / 1000; // seconds

      const newResources = { ...state.resources };
      let totalResources = 0;

      // Update resources based on gathering rates
      Object.entries(state.gatheringRates).forEach(([resource, rate]) => {
        if (rate > 0) {
          const gain = rate * deltaTime;
          newResources[resource] = Math.floor((newResources[resource] + gain) * 100) / 100;
        }
      });

      // Calculate total resources for storage check
      totalResources = Object.values(newResources).reduce((sum, val) => sum + val, 0);

      // Cap at storage limit
      if (totalResources > state.storage.max) {
        const ratio = state.storage.max / totalResources;
        Object.keys(newResources).forEach(resource => {
          newResources[resource] = Math.floor(newResources[resource] * ratio);
        });
        totalResources = state.storage.max;
      }

      return {
        resources: newResources,
        storage: { ...state.storage, current: totalResources },
        lastUpdateTime: now,
      };
    });
  },

  // Calculate and apply idle gains when app returns from background
  applyIdleGains: () => {
    const state = get();
    const gains = calculateIdleGains(state.lastUpdateTime, state.gatheringRates);

    set((state) => {
      const newResources = { ...state.resources };
      Object.entries(gains).forEach(([resource, amount]) => {
        newResources[resource] += amount;
      });

      // Apply storage limit
      let totalResources = Object.values(newResources).reduce((sum, val) => sum + val, 0);
      if (totalResources > state.storage.max) {
        const ratio = state.storage.max / totalResources;
        Object.keys(newResources).forEach(resource => {
          newResources[resource] = Math.floor(newResources[resource] * ratio);
        });
        totalResources = state.storage.max;
      }

      return {
        resources: newResources,
        storage: { ...state.storage, current: totalResources },
        lastUpdateTime: Date.now(),
      };
    });
  },

  // Save game state to AsyncStorage
  saveGame: async () => {
    try {
      const state = get();
      const saveData = {
        currentAge: state.currentAge,
        resources: state.resources,
        buildings: state.buildings,
        storage: state.storage,
        activeGathering: state.activeGathering,
        gatheringRates: state.gatheringRates,
        map: state.map,
        lastUpdateTime: state.lastUpdateTime,
      };
      await AsyncStorage.setItem('gameState', JSON.stringify(saveData));
    } catch (error) {
      console.error('Error saving game:', error);
    }
  },

  // Load game state from AsyncStorage
  loadGame: async () => {
    try {
      const savedState = await AsyncStorage.getItem('gameState');
      if (savedState) {
        const parsed = JSON.parse(savedState);
        set(parsed);
        get().applyIdleGains();
      }
    } catch (error) {
      console.error('Error loading game:', error);
    }
  },

  // Reset game
  resetGame: () => {
    set({
      currentAge: GAME_CONFIG.AGES.STONE,
      lastUpdateTime: Date.now(),
      resources: {
        sticks: 0,
        stones: 0,
        flint: 0,
        plantFiber: 0,
        clay: 0,
        rope: 0,
        pottery: 0,
      },
      storage: {
        current: 0,
        max: GAME_CONFIG.STARTING_STORAGE,
      },
      buildings: {},
      activeGathering: {
        sticks: false,
        stones: false,
        flint: false,
        plantFiber: false,
        clay: false,
      },
      map: {
        unlockedAreas: ['start'],
        placedBuildings: [],
        connections: [],
      },
      gatheringRates: {
        sticks: 0,
        stones: 0,
        flint: 0,
        plantFiber: 0,
        clay: 0,
      },
    });
  },
}));
