// Global game configuration
export const GAME_CONFIG = {
  // Base gathering rates (resources per second)
  BASE_GATHERING_RATE: {
    sticks: 1 / 20,  // 1 stick per 20 seconds
    stones: 1 / 25,  // 1 stone per 25 seconds
    flint: 1 / 30,   // 1 flint per 30 seconds
    plantFiber: 1 / 35, // 1 plant fiber per 35 seconds
    clay: 1 / 40,    // 1 clay per 40 seconds
  },

  // Starting storage capacity
  STARTING_STORAGE: 50,

  // Age progression
  AGES: {
    STONE: 'STONE_AGE',
    BRONZE: 'BRONZE_AGE',
    IRON: 'IRON_AGE',
    INDUSTRIAL: 'INDUSTRIAL_AGE',
    MODERN: 'MODERN_AGE',
  },

  // Transport types
  TRANSPORT: {
    WALKING_PATH: {
      id: 'walkingPath',
      name: 'Walking Path',
      range: 3,
      speed: 1,
      costPerTile: { sticks: 2 },
    },
    ROAD: {
      id: 'road',
      name: 'Road',
      range: 5,
      speed: 2,
      costPerTile: { stones: 3, sticks: 1 },
    },
  },

  // Update interval for game loop (milliseconds)
  UPDATE_INTERVAL: 1000, // Update every second
};
