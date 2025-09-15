import React from 'react';
import { View } from 'react-native';
import { SpatialNavigationNode } from 'react-tv-space-navigation';
import { SpatialRailItemProps } from '../../types';
import { FocusIndicator, RailImage } from './components';
import { useFocusHandlers } from './hooks/useFocusHandlers';
import { styles } from './styles';

'use memo';

const SpatialRailItem: React.FC<SpatialRailItemProps> = ({
  item,
  index,
  orientation,
  isFirst,
  isLast,
  onPress,
}) => {
  const isLandscape = orientation === 'landscape';
  const { handlePress, handleFocus, handleBlur } = useFocusHandlers({ item, onPress });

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
            isFirst && styles.first,
            isLast && styles.last,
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
};

export default SpatialRailItem;
