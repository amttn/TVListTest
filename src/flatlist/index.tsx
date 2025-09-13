import React, { useState, useCallback } from 'react';
import { FlatList, ListRenderItem, Dimensions } from 'react-native';
import { styles } from './styles';
import { generateDefaultData } from './dataGenerator';
import { CustomFlatListProps, ListItemData } from '../types';
import { FLATLIST_CONFIG, RAIL_CONFIG } from '../constants';
import { Rail } from '../components';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import tvNormalize from '../utils/tvNormalize';

'use memo';

const defaultData: ListItemData[] = generateDefaultData();
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const CustomFlatList: React.FC<CustomFlatListProps> = ({ 
  data = defaultData, 
  onRailItemPress
}) => {
  const { flatListRef } = useSmoothScroll();
  const [focusedRailIndex, setFocusedRailIndex] = useState<number | null>(null);
  
  // Calculate rail height based on orientation
  const getRailHeight = (orientation: 'portrait' | 'landscape') => {
    const titleHeight = tvNormalize(38); // lineHeight from Rail title
    const marginBetweenTitleAndRail = tvNormalize(14);
    const itemHeight = orientation === 'portrait' ? tvNormalize(344) : tvNormalize(231);
    const railBottomMargin = tvNormalize(20);
    
    return titleHeight + marginBetweenTitleAndRail + itemHeight + railBottomMargin;
  };

  // Get item layout for FlatList optimization and scrollToIndex
  const getItemLayout = useCallback((data: ListItemData[] | null | undefined, index: number) => {
    if (!data || !data[index]) {
      return { length: 0, offset: 0, index };
    }
    
    const item = data[index];
    const railHeight = getRailHeight(item.orientation);
    const offset = index * railHeight;
    
    return {
      length: railHeight,
      offset,
      index,
    };
  }, []);

  // Handle rail focus and scroll to center using scrollToIndex
  const handleRailFocus = useCallback((railIndex: number, orientation: 'portrait' | 'landscape') => {
    setFocusedRailIndex(railIndex);
    
    if (flatListRef.current && railIndex >= 0 && railIndex < data.length) {
      try {
        flatListRef.current.scrollToIndex({
          index: railIndex,
          animated: true,
          viewPosition: 0.5, // Center the item vertically (0.5 = middle of screen)
        });
      } catch (error) {
        console.warn('ScrollToIndex failed:', error);
        // Fallback to scrollToOffset if scrollToIndex fails
        const railHeight = getRailHeight(orientation);
        const offset = railIndex * railHeight;
        const centerOffset = offset - (SCREEN_HEIGHT / 2) + (railHeight / 2);
        
        flatListRef.current.scrollToOffset({
          offset: Math.max(0, centerOffset),
          animated: true,
        });
      }
    }
  }, [flatListRef, data.length]);

  const renderItem: ListRenderItem<ListItemData> = ({ item, index }) => (
    <Rail
      title={item.title}
      items={item.railItems}
      orientation={item.orientation}
      onItemPress={(railItem, railTitle) => onRailItemPress?.(railItem, railTitle)}
      onRailFocus={() => handleRailFocus(index, item.orientation)}
    />
  );

  return (
    <FlatList
      ref={flatListRef}
      data={data}
      scrollEnabled={false}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      getItemLayout={getItemLayout}
      style={styles.container}
      showsVerticalScrollIndicator={false}
      // Performance optimizations for large datasets
      removeClippedSubviews={FLATLIST_CONFIG.REMOVE_CLIPPED_SUBVIEWS}
      maxToRenderPerBatch={FLATLIST_CONFIG.MAX_TO_RENDER_PER_BATCH}
      updateCellsBatchingPeriod={FLATLIST_CONFIG.UPDATE_CELLS_BATCHING_PERIOD}
      initialNumToRender={FLATLIST_CONFIG.INITIAL_NUM_TO_RENDER}
      windowSize={FLATLIST_CONFIG.WINDOW_SIZE}
      // Smooth scrolling configuration
      decelerationRate={FLATLIST_CONFIG.DECELERATION_RATE}
      scrollEventThrottle={FLATLIST_CONFIG.SCROLL_EVENT_THROTTLE}
      snapToAlignment={FLATLIST_CONFIG.SNAP_TO_ALIGNMENT}
      // TV-optimized smooth scrolling
      bounces={false}
      bouncesZoom={false}
      alwaysBounceVertical={false}
      overScrollMode="never"
      // Enhanced scroll performance
      disableIntervalMomentum={true}
      disableScrollViewPanResponder={false}
    />
  );
};

export default CustomFlatList;
