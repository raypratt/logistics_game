import { useEffect } from 'react';
import { AppState } from 'react-native';
import { useGameStore } from './gameState';
import { GAME_CONFIG } from '../constants/gameConfig';

// Custom hook to handle the game loop and lifecycle
export const useGameLoop = () => {
  const { updateGameState, applyIdleGains, saveGame, loadGame } = useGameStore();

  // Load game on mount
  useEffect(() => {
    loadGame();
  }, []);

  // Game update loop
  useEffect(() => {
    const interval = setInterval(() => {
      updateGameState();
    }, GAME_CONFIG.UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  // Auto-save periodically
  useEffect(() => {
    const saveInterval = setInterval(() => {
      saveGame();
    }, 10000); // Save every 10 seconds

    return () => clearInterval(saveInterval);
  }, []);

  // Handle app state changes (background/foreground)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        // App came to foreground
        applyIdleGains();
      } else if (nextAppState === 'background') {
        // App went to background
        saveGame();
      }
    });

    return () => {
      subscription?.remove();
    };
  }, []);
};
