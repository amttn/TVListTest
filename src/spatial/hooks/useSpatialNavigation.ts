import { useKeyPressDebouncer } from '../../hooks/useKeyPressDebouncer';

interface SpatialNavigationConfig {
  upDownDebounceTimeInMs?: number;
  leftRightDebounceTimeInMs?: number;
}

/**
 * Hook for configuring spatial navigation settings
 * @param config - Configuration for spatial navigation
 */
export const useSpatialNavigation = (config: SpatialNavigationConfig = {}) => {
  const {
    upDownDebounceTimeInMs = 200,    // Faster for spatial navigation
    leftRightDebounceTimeInMs = 100, // Very responsive for item browsing
  } = config;

  // Initialize key press debouncer with spatial navigation optimized settings
  useKeyPressDebouncer({
    upDownDebounceTimeInMs,
    leftRightDebounceTimeInMs,
  });
};

export default useSpatialNavigation;
