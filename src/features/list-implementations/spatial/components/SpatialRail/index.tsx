import React, { useCallback, useImperativeHandle } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { SpatialRailProps } from '../../../shared/types/listTypes';
import { RailTitle, RailItemList } from './components';
import { useImagePreloader } from './utils/imagePreloader';
import { styles } from './styles';

'use memo';

export interface SpatialRailRef {
  animateOpacity: (opacity: number, duration?: number) => void;
}

interface SpatialRailPropsWithRef extends SpatialRailProps {
  ref?: React.Ref<SpatialRailRef>;
  onItemFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onItemBlur: (verticalIndex: number, horizontalIndex: number) => void;
}

const SpatialRail: React.FC<SpatialRailPropsWithRef> = ({
  title,
  items,
  orientation,
  onItemFocus,
  onItemPress,
  onItemBlur,
  ref,
}) => {
  // Preload images for better performance
  useImagePreloader(items);

  // Animated opacity value
  const opacity = useSharedValue(1);

  // Expose opacity animation method to parent
  useImperativeHandle(ref, () => ({
    animateOpacity: (newOpacity: number, duration: number = 400) => {
      opacity.value = withTiming(newOpacity, {
        duration,
        easing: Easing.out(Easing.cubic),
      });
    },
  }), [opacity]);

  // Animated style for opacity
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }), [opacity]);

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <RailTitle title={title} />
      <RailItemList
        items={items}
        orientation={orientation}
        onItemPress={onItemPress}
        onItemFocus={onItemFocus}
        onItemBlur={onItemBlur}
      />
    </Animated.View>
  );
};

SpatialRail.displayName = 'SpatialRail';

export default React.memo(SpatialRail);
