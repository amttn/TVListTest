import React from 'react';
import { FlatList, ListRenderItem } from 'react-native';
import { styles } from './CustomFlatList.styles';
import { generateDefaultData } from '../../shared/data/dataGenerator';
import { CustomFlatListProps, ListItemData, RailItem } from '../../shared/types/listTypes';
import { FLATLIST_CONFIG, RAIL_CONFIG } from '../../../../shared/constants';
import Rail from './Rail';

'use memo';

const defaultData: ListItemData[] = generateDefaultData();

const CustomFlatList: React.FC<CustomFlatListProps> = ({ 
  data = defaultData, 
  onRailItemPress
}) => {
  const renderItem: ListRenderItem<ListItemData> = ({ item }) => (
    <Rail
      title={item.title}
      items={item.railItems}
      orientation={item.orientation}
      onItemPress={(railItem: RailItem, railTitle: string) => onRailItemPress?.(railItem, railTitle)}
    />
  );

  return (
    <FlatList
      data={data}
      scrollEnabled={true}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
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
