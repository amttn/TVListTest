import React, { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import { SpatialNavigationVirtualizedList } from 'react-tv-space-navigation';
import { useDebouncedCallback } from 'use-debounce';
import { ListItemData } from '../../shared/types/listTypes';
import { itemSizeCalculator } from '../utils/itemSizeCalculator';
import SpatialRail, { SpatialRailRef } from './SpatialRail';
import { styles } from './styles';
import { tvNormalize } from '../../../../shared';

'use memo';

interface SpatialNavigationListProps {
  data: ListItemData[];
  onItemPress?: (verticalIndex: number, horizontalIndex: number) => void;
  onItemFocus?: (verticalIndex: number, horizontalIndex: number) => void;
  onItemBlur?: (verticalIndex: number, horizontalIndex: number) => void;
}

const SpatialNavigationList: React.FC<SpatialNavigationListProps> = React.memo(({
  data,
  onItemPress,
  onItemFocus,
  onItemBlur,
}) => {
  const railRefs = useRef<{ [key: string]: SpatialRailRef }>({});
  const lastFocusedRailIndex = useRef<number>(-1);

  /**
   * Updates rail opacities based on current focus position
   * Optimized to only update 7 rails (-3, current, +3) for better performance
   */
  const updateRailOpacities = useCallback((verticalIndex: number, isScrolling: boolean) => {
    // Define the range of rails to update (-3 to +3)
    const startIndex = Math.max(0, verticalIndex - 3);
    const endIndex = Math.min(data.length - 1, verticalIndex + 3);
    
    // Update only the rails in the visible range
    for (let index = startIndex; index <= endIndex; index++) {
      const rail = data[index];
      if (!rail) continue;

      let railNewOpacity: number = 1;
      
      if (isScrolling) {
        // During scrolling: show 7 rails (3 before + current + 3 after)
        railNewOpacity = index >= verticalIndex - 3 && index <= verticalIndex + 3 ? 1 : 0;
      } else {
        // When stopped: show 4 rails (current + 3 after)
        railNewOpacity = index >= verticalIndex && index <= verticalIndex + 3 ? 1 : 0;
      }

      const railKey = `rail-${rail.id}`;
      const railRef = railRefs.current[railKey];

      if (railRef && railRef.animateOpacity) {
        const duration = isScrolling ? 200 : 400;
        railRef.animateOpacity(railNewOpacity, duration);
      }
    }
  }, [data]);

  // Debounced version for smooth transitions
  const debouncedUpdateRailOpacities = useDebouncedCallback(updateRailOpacities, 500);

  /**
   * Handles focus changes and triggers opacity updates
   */
  const onFocusChanged = useCallback((verticalIndex: number, horizontalIndex: number) => {
    if (lastFocusedRailIndex.current !== verticalIndex) {
      lastFocusedRailIndex.current = verticalIndex;

      // Cancel any pending debounced calls
      debouncedUpdateRailOpacities.cancel();

      // Immediate update for scrolling state
      updateRailOpacities(verticalIndex, true);

      // Debounced update for final state
      debouncedUpdateRailOpacities(verticalIndex, false);
    }
  }, [updateRailOpacities, debouncedUpdateRailOpacities]);


  const handleItemPress = useCallback((verticalIndex: number, horizontalIndex: number) => {
    onItemPress?.(verticalIndex, horizontalIndex);
  }, [onItemPress]);

  const handleItemFocus = useCallback((verticalIndex: number, horizontalIndex: number) => {
    onItemFocus?.(verticalIndex, horizontalIndex);
    onFocusChanged(verticalIndex, horizontalIndex);
  }, [onItemFocus, onFocusChanged]);

  const handleItemBlur = useCallback((verticalIndex: number, horizontalIndex: number) => {
    onItemBlur?.(verticalIndex, horizontalIndex);
  }, [onItemBlur]);

  const renderItem = useCallback(({ item, index }: { item: unknown; index: number }) => {
    const railData = item as ListItemData;
    const railKey = `rail-${railData.id}`;

    return (
      <SpatialRail
        ref={(ref: SpatialRailRef | null) => {
          if (ref) {
            railRefs.current[railKey] = ref;
          } else {
            delete railRefs.current[railKey];
          }
        }}
        title={railData.title}
        items={railData.railItems}
        orientation={railData.orientation}
        onItemFocus={handleItemFocus}
        onItemPress={handleItemPress}
        onItemBlur={handleItemBlur}
      />
    );
  }, [handleItemPress, handleItemFocus, handleItemBlur]);

  return (
    <View style={styles.listContainer}>
      <SpatialNavigationVirtualizedList
        data={data}
        renderItem={renderItem}
        style={styles.list}
        orientation="vertical"
        itemSize={itemSizeCalculator}
        additionalItemsRendered={100}
        nbMaxOfItems={100}
        scrollDuration={250}
      />
      <View style={styles.globalFocusOverlay}>
          <View style={styles.globalFocusBorder} />
          <View style={styles.globalFocusGlow} />
        </View>
    </View>
  );
});

export default SpatialNavigationList;
