import { useCallback } from 'react';
import { RailItem } from '../../../../shared/types/listTypes';

interface FocusHandlersConfig {
  item: RailItem;
  onPress: (verticalIndex: number, horizontalIndex: number) => void;
  onFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onBlur: (verticalIndex: number, horizontalIndex: number) => void;
}

/**
 * Hook for handling focus events in spatial rail items
 * @param config - Configuration object with item and press handler
 * @returns Object with focus, blur, and press handlers
 */
export const useFocusHandlers = ({ item, onPress, onFocus, onBlur }: FocusHandlersConfig) => {
  const handlePress = useCallback(() => {
    onPress(item.verticalIndex, item.horizontalIndex);
  }, [item, onPress]);

  const handleFocus = useCallback(() => {
    // Focus handling logic can be added here if needed
    onFocus(item.verticalIndex, item.horizontalIndex);
  }, [item, onFocus]);

  const handleBlur = useCallback(() => {
    // Blur handling logic can be added here if needed
    onBlur(item.verticalIndex, item.horizontalIndex);
  }, [item, onBlur]);

  return {
    handlePress,
    handleFocus,
    handleBlur,
  };
};

export default useFocusHandlers;
