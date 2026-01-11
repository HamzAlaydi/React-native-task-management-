/**
 * Application Configuration Constants
 * Centralizes configuration values used throughout the application
 */
import { Dimensions } from 'react-native';

export const SCREEN_DIMENSIONS = Dimensions.get('window');

export const PARTICLE_CONFIG = {
  COUNT: 50,
  MIN_SIZE: 2,
  MAX_SIZE: 6,
  MIN_DURATION: 2000,
  MAX_DURATION: 5000,
  MIN_DELAY: 0,
  MAX_DELAY: 2000,
  MIN_OPACITY: 0.1,
  MAX_OPACITY: 0.5,
};

export const COLORS = {
  BACKGROUND: {
    PRIMARY: '#0a0e27',
    OVERLAY: 'rgba(16, 185, 129, 0.05)',
  },
  PRIMARY: '#10b981',
  TEXT: {
    PRIMARY: '#ffffff',
    SECONDARY: 'rgba(255, 255, 255, 0.6)',
    DISABLED: 'rgba(255, 255, 255, 0.4)',
  },
  PARTICLE: 'rgba(16, 185, 129, 0.3)',
  ERROR: '#ef4444',
  GLASS: {
    BACKGROUND: 'rgba(255, 255, 255, 0.08)',
    BORDER: 'rgba(255, 255, 255, 0.1)',
  },
};

export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 20,
  XXL: 24,
};

export const BORDER_RADIUS = {
  SM: 8,
  MD: 12,
  LG: 16,
};

