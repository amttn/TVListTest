import { Dimensions } from 'react-native';

// Get screen dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Screen width utility
 * @returns Current screen width
 */
export const getScreenWidth = (): number => SCREEN_WIDTH;

/**
 * Screen height utility  
 * @returns Current screen height
 */
export const getScreenHeight = (): number => SCREEN_HEIGHT;

/**
 * Screen dimensions object
 */
export const screenDimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
} as const;

export default screenDimensions;
