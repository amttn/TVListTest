import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { SpatialNavigationVirtualizedList } from 'react-tv-space-navigation';
import { RailItem, RailOrientation } from '../../../../shared/types/listTypes';
import { getItemSizeCalculator } from '../utils/itemSizeCalculator';
import SpatialRailItem from '../../SpatialRailItem';
import { styles } from '../styles';

'use memo';

interface RailItemListProps {
  items: RailItem[];
  orientation: RailOrientation;
  onItemPress: (verticalIndex: number, horizontalIndex: number) => void;
  onItemFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onItemBlur: (verticalIndex: number, horizontalIndex: number) => void;
}

const RailItemList: React.FC<RailItemListProps> = React.memo(({
  items,
  orientation,
  onItemPress,
  onItemFocus,
  onItemBlur,
}) => {
  const itemSizeCalculator = useMemo(() => getItemSizeCalculator(orientation), [orientation]);

  const renderItem = useCallback(({ item }: { item: RailItem; index: number }) => (
    <SpatialRailItem
      item={item}
      orientation={orientation}
      onPress={onItemPress}
      onFocus={onItemFocus}
      onBlur={onItemBlur}
    />
  ), [orientation, onItemPress, onItemFocus, onItemBlur]);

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
