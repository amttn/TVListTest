import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions for TV (1920x1080)
const BASE_WIDTH = 1920;
const BASE_HEIGHT = 1080;

// Calculate scale factors
const scaleWidth = SCREEN_WIDTH / BASE_WIDTH;
const scaleHeight = SCREEN_HEIGHT / BASE_HEIGHT;
const scale = Math.min(scaleWidth, scaleHeight);

/**
 * Normalize dimensions for TV screens
 * @param size - The size to normalize
 * @returns Normalized size for current TV screen
 */
export const tvNormalize = (size: number): number => {
  return Math.round(size * scale);
};

export default tvNormalize;
