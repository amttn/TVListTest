import React from 'react';
import { Dimensions } from 'react-native';
import { FlashList, ListRenderItem } from '@shopify/flash-list';
import { styles } from './styles';
import { generateDefaultData } from '../../shared/data/dataGenerator';
import { CustomFlashListProps, ListItemData, RailItem } from '../../shared/types/listTypes';
import { FLASHLIST_CONFIG } from '../../../../shared/constants';
import Rail from '../../../list-implementations/flatlist/components/Rail';
import { tvNormalize } from '../../../../shared';

'use memo';

const defaultData: ListItemData[] = generateDefaultData();

const CustomFlashList: React.FC<CustomFlashListProps> = ({ 
  data = defaultData, 
  onRailItemPress
}) => {
  // Calculate estimated item size based on orientation
  const getEstimatedItemSize = () => {
    // Use average of portrait and landscape rail heights
    const portraitHeight = tvNormalize(38) + tvNormalize(14) + tvNormalize(344) + tvNormalize(20); // 416px
    const landscapeHeight = tvNormalize(38) + tvNormalize(14) + tvNormalize(231) + tvNormalize(20); // 303px
    return (portraitHeight + landscapeHeight) / 2; // Average: ~360px
  };

  const renderItem: ListRenderItem<ListItemData> = ({ item }) => (
    <Rail
      title={item.title}
      items={item.railItems}
      orientation={item.orientation}
      onItemPress={(railItem: RailItem, railTitle: string) => onRailItemPress?.(railItem, railTitle)}
    />
  );

  return (
    <FlashList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={styles.container}
      showsVerticalScrollIndicator={false}
      // FlashList performance optimizations
      drawDistance={FLASHLIST_CONFIG.DRAW_DISTANCE}
      // TV-optimized smooth scrolling
      decelerationRate={FLASHLIST_CONFIG.DECELERATION_RATE}
      scrollEventThrottle={FLASHLIST_CONFIG.SCROLL_EVENT_THROTTLE}
      bounces={false}
      alwaysBounceVertical={false}
      overScrollMode="never"
      // Enhanced scroll performance
      disableIntervalMomentum={true}
    />
  );
};

export default CustomFlashList;
