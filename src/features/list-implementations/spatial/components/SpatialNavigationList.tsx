import React, { useCallback } from 'react';
import { View } from 'react-native';
import { SpatialNavigationVirtualizedList } from 'react-tv-space-navigation';
import { ListItemData, RailItem } from '../../shared/types/listTypes';
import { SPATIAL_CONFIG } from '../../../../shared/constants';
import { itemSizeCalculator } from '../utils/itemSizeCalculator';
import RailRenderer from './RailRenderer';
import { styles } from './styles';

'use memo';

interface SpatialNavigationListProps {
  data: ListItemData[];
  onRailItemPress?: (railItem: RailItem, railTitle: string) => void;
}

const SpatialNavigationList: React.FC<SpatialNavigationListProps> = React.memo(({
  data,
  onRailItemPress,
}) => {
  const renderItem = useCallback(({ item, index }: { item: unknown; index: number }) => (
    <RailRenderer
      item={item}
      index={index}
      data={data}
      onRailItemPress={onRailItemPress}
    />
  ), [data, onRailItemPress]);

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
      />
    </View>
  );
});

export default SpatialNavigationList;
