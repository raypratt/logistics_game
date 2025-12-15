// Stone Age resource and building definitions

// Resource types available in Stone Age
export const STONE_AGE_RESOURCES = {
  sticks: {
    id: 'sticks',
    name: 'Sticks',
    icon: '🪵',
    description: 'Basic wood gathered from forests',
  },
  stones: {
    id: 'stones',
    name: 'Stones',
    icon: '🪨',
    description: 'Rocks gathered from the ground',
  },
  flint: {
    id: 'flint',
    name: 'Flint',
    icon: '◆',
    description: 'Sharp stone for tool making',
    unlockRequirement: { building: 'campfire' },
  },
  plantFiber: {
    id: 'plantFiber',
    name: 'Plant Fiber',
    icon: '🌾',
    description: 'Fibrous plants for crafting',
    unlockRequirement: { building: 'hardenedTools' },
  },
  clay: {
    id: 'clay',
    name: 'Clay',
    icon: '🟤',
    description: 'Moldable earth for pottery',
    unlockRequirement: { building: 'kiln' },
  },
  rope: {
    id: 'rope',
    name: 'Rope',
    icon: '🪢',
    description: 'Cordage made from plant fiber',
    processedFrom: ['plantFiber', 'sticks'],
  },
  pottery: {
    id: 'pottery',
    name: 'Pottery',
    icon: '🏺',
    description: 'Clay vessels fired in a kiln',
    processedFrom: ['clay'],
  },
};

// Building definitions for Stone Age
export const STONE_AGE_BUILDINGS = {
  // Tier 1 - Starting buildings
  handAxe: {
    id: 'handAxe',
    name: 'Hand Axe',
    icon: '🪓',
    description: 'Increases stick gathering rate by 2x',
    tier: 1,
    cost: { stones: 5 },
    effect: {
      type: 'gatheringMultiplier',
      resource: 'sticks',
      multiplier: 2,
    },
    unlockRequirement: null,
  },

  stonePile: {
    id: 'stonePile',
    name: 'Stone Pile',
    icon: '⛰️',
    description: 'Storage capacity +50',
    tier: 1,
    cost: { sticks: 3, stones: 3 },
    effect: {
      type: 'storage',
      amount: 50,
    },
    unlockRequirement: null,
  },

  campfire: {
    id: 'campfire',
    name: 'Campfire',
    icon: '🔥',
    description: 'Unlocks fire-based processing and flint deposits',
    tier: 1,
    cost: { sticks: 10, stones: 5 },
    effect: {
      type: 'unlock',
      unlocks: ['flint'],
    },
    unlockRequirement: null,
  },

  // Tier 2 - Campfire unlocks
  hardenedTools: {
    id: 'hardenedTools',
    name: 'Hardened Tools',
    icon: '⚒️',
    description: 'Gathering rate 3x for sticks and stones',
    tier: 2,
    cost: { stones: 8, flint: 5 },
    effect: {
      type: 'gatheringMultiplier',
      resources: ['sticks', 'stones'],
      multiplier: 3,
    },
    unlockRequirement: { building: 'campfire' },
  },

  foodDryingRack: {
    id: 'foodDryingRack',
    name: 'Food Drying Rack',
    icon: '🥩',
    description: 'Process sticks into preserved food (higher value)',
    tier: 2,
    cost: { sticks: 15 },
    effect: {
      type: 'processing',
      input: { sticks: 2 },
      output: { preservedFood: 1 },
      value: 5,
    },
    unlockRequirement: { building: 'campfire' },
  },

  // Tier 3 - Advanced Stone Age
  cordageStation: {
    id: 'cordageStation',
    name: 'Cordage Station',
    icon: '🪢',
    description: 'Combine fiber and sticks into rope (valuable trade good)',
    tier: 3,
    cost: { plantFiber: 20, sticks: 10 },
    effect: {
      type: 'processing',
      input: { plantFiber: 3, sticks: 2 },
      output: { rope: 1 },
      value: 10,
    },
    unlockRequirement: { building: 'hardenedTools' },
  },

  kiln: {
    id: 'kiln',
    name: 'Kiln',
    icon: '🏺',
    description: 'Unlocks pottery production from clay',
    tier: 3,
    cost: { stones: 30, sticks: 20 },
    effect: {
      type: 'unlock',
      unlocks: ['clay'],
    },
    unlockRequirement: { building: 'hardenedTools' },
  },

  simplePottery: {
    id: 'simplePottery',
    name: 'Simple Pottery',
    icon: '🏺',
    description: 'Storage capacity +100, unlocks Bronze Age research',
    tier: 3,
    cost: { clay: 15 },
    effect: {
      type: 'storage',
      amount: 100,
    },
    unlockRequirement: { building: 'kiln' },
  },

  scoutsCamp: {
    id: 'scoutsCamp',
    name: "Scout's Camp",
    icon: '🏕️',
    description: 'Discover distant lands with copper and tin deposits (Bronze Age)',
    tier: 3,
    cost: { sticks: 50, stones: 30, pottery: 10 },
    effect: {
      type: 'ageTransition',
      nextAge: 'BRONZE_AGE',
    },
    unlockRequirement: { building: 'simplePottery' },
  },
};

// Map deposit types for Stone Age
export const STONE_AGE_DEPOSITS = {
  forest: {
    id: 'forest',
    name: 'Forest',
    icon: '🌲',
    resource: 'sticks',
    initiallyVisible: true,
  },
  rockyGround: {
    id: 'rockyGround',
    name: 'Rocky Ground',
    icon: '🪨',
    resource: 'stones',
    initiallyVisible: true,
  },
  flintDeposit: {
    id: 'flintDeposit',
    name: 'Flint Deposit',
    icon: '◆',
    resource: 'flint',
    unlockRequirement: { building: 'campfire' },
  },
  plantFiberArea: {
    id: 'plantFiberArea',
    name: 'Plant Fiber Area',
    icon: '🌾',
    resource: 'plantFiber',
    unlockRequirement: { building: 'hardenedTools' },
  },
  clayDeposit: {
    id: 'clayDeposit',
    name: 'Clay Deposit',
    icon: '🟤',
    resource: 'clay',
    unlockRequirement: { building: 'kiln' },
  },
};
