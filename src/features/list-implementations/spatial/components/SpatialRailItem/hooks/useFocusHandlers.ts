import { useCallback } from 'react';
import { RailItem } from '../../../../shared/types/listTypes';

interface FocusHandlersConfig {
  item: RailItem;
  onPress: (item: RailItem) => void;
}

/**
 * Hook for handling focus events in spatial rail items
 * @param config - Configuration object with item and press handler
 * @returns Object with focus, blur, and press handlers
 */
export const useFocusHandlers = ({ item, onPress }: FocusHandlersConfig) => {
  const handlePress = useCallback(() => {
    onPress(item);
  }, [item, onPress]);

  const handleFocus = useCallback(() => {
    // Focus handling logic can be added here if needed
  }, []);

  const handleBlur = useCallback(() => {
    // Blur handling logic can be added here if needed
  }, []);

  return {
    handlePress,
    handleFocus,
    handleBlur,
  };
};

export default useFocusHandlers;
