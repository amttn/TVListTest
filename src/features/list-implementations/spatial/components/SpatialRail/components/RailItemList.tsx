import React from 'react';
import { View } from 'react-native';
import { SpatialNavigationVirtualizedList } from 'react-tv-space-navigation';
import { RailItem, RailOrientation } from '../../../../shared/types/listTypes';
import { SPATIAL_CONFIG } from '../../../../../../shared/constants';
import { getItemSizeCalculator } from '../utils/itemSizeCalculator';
import SpatialRailItem from '../../SpatialRailItem';
import { styles } from '../styles';

'use memo';

interface RailItemListProps {
  items: RailItem[];
  orientation: RailOrientation;
  onItemPress: (item: RailItem) => void;
}

const RailItemList: React.FC<RailItemListProps> = ({
  items,
  orientation,
  onItemPress,
}) => {
  const itemSizeCalculator = getItemSizeCalculator(orientation);

  const renderItem = ({ item, index }: { item: RailItem; index: number }) => (
    <SpatialRailItem
      item={item}
      index={index}
      orientation={orientation}
      isFirst={index === 0}
      isLast={index === items.length - 1}
      onPress={onItemPress}
    />
  );

  return (
    <View style={styles.listContainer}>
      <SpatialNavigationVirtualizedList
        data={items}
        renderItem={renderItem}
        itemSize={itemSizeCalculator}
        orientation="horizontal"
        scrollBehavior="stick-to-start"
        scrollDuration={SPATIAL_CONFIG.SCROLL_DURATION}
      />
    </View>
  );
};

export default RailItemList;
