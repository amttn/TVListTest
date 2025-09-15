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
  const handlePress = () => {
    console.log(`[SPATIAL RAIL ITEM] Pressed: ${item.title}`);
    onPress(item);
  };

  const handleFocus = () => {
    console.log(`[SPATIAL RAIL ITEM] Focused: ${item.title}`);
  };

  const handleBlur = () => {
    console.log(`[SPATIAL RAIL ITEM] Blurred: ${item.title}`);
  };

  return {
    handlePress,
    handleFocus,
    handleBlur,
  };
};

export default useFocusHandlers;
