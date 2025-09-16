import React, { useCallback } from 'react';
import { View } from 'react-native';
import { SpatialNavigationVirtualizedList } from 'react-tv-space-navigation';
import { ListItemData, RailItem } from '../../shared/types/listTypes';
import { SPATIAL_CONFIG } from '../../../../shared/constants';
import { itemSizeCalculator } from '../utils/itemSizeCalculator';
import SpatialRail from './SpatialRail';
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
  const handleItemPress = useCallback((railItem: RailItem, railTitle: string) => {
    onRailItemPress?.(railItem, railTitle);
  }, [onRailItemPress]);

  const renderItem = useCallback(({ item }: { item: unknown; index: number }) => {
    const railData = item as ListItemData;
    
    return (
      <SpatialRail
        title={railData.title}
        items={railData.railItems}
        orientation={railData.orientation}
        onItemPress={handleItemPress}
      />
    );
  }, [handleItemPress]);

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
