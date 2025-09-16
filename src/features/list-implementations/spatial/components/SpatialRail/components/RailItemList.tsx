import React, { useCallback, useMemo } from 'react';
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

const RailItemList: React.FC<RailItemListProps> = React.memo(({
  items,
  orientation,
  onItemPress,
}) => {
  const itemSizeCalculator = useMemo(() => getItemSizeCalculator(orientation), [orientation]);

  const renderItem = useCallback(({ item, index }: { item: RailItem; index: number }) => (
    <SpatialRailItem
      item={item}
      index={index}
      orientation={orientation}
      isFirst={index === 0}
      isLast={index === items.length - 1}
      onPress={onItemPress}
    />
  ), [orientation, items.length, onItemPress]);

  return (
    <View style={styles.listContainer}>
      <SpatialNavigationVirtualizedList
        data={items}
        renderItem={renderItem}
        itemSize={itemSizeCalculator}
        orientation="horizontal"
        scrollBehavior="stick-to-start"
      />
    </View>
  );
});

export default RailItemList;
