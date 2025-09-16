import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SpatialNavigationNode } from 'react-tv-space-navigation';
import { SpatialRailItemProps } from '../../../shared/types/listTypes';
import { FocusIndicator, RailImage } from './components';
import { useFocusHandlers } from './hooks/useFocusHandlers';
import { styles } from './styles';

'use memo';

const SpatialRailItem: React.FC<SpatialRailItemProps> = React.memo(({
  item,
  orientation,
  onPress,
  onFocus,
  onBlur,
}) => {
  const { handlePress, handleFocus, handleBlur } = useFocusHandlers({ item, onPress, onFocus, onBlur });
  const isLandscape = orientation === 'landscape';

  return (
    <SpatialNavigationNode
      isFocusable
      onSelect={handlePress}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {({ isFocused, isActive, isRootActive }) => (
        <View
          style={[
            isLandscape ? styles.containerLandscape : styles.container,
            isFocused && styles.focused,
          ]}
        >
          <RailImage
            item={item}
            orientation={orientation}
            isFocused={isFocused}
          />
          <FocusIndicator isFocused={isFocused} />
        </View>
      )}
    </SpatialNavigationNode>
  );
});

export default SpatialRailItem;
