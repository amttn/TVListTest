import React, { useCallback } from 'react';
import { ListItemData, RailItem } from '../../shared/types/listTypes';
import SpatialRail from './SpatialRail';

'use memo';

interface RailRendererProps {
  item: unknown;
  index: number;
  data: ListItemData[];
  onRailItemPress?: (railItem: RailItem, railTitle: string) => void;
}

const RailRenderer: React.FC<RailRendererProps> = React.memo(({
  item,
  index,
  data,
  onRailItemPress,
}) => {
  const railData = item as ListItemData;

  const handleItemPress = useCallback((railItem: RailItem, railTitle: string) => {
    onRailItemPress?.(railItem, railTitle);
  }, [onRailItemPress]);

  return (
    <SpatialRail
      title={railData.title}
      items={railData.railItems}
      orientation={railData.orientation}
      railIndex={index}
      isFirstRail={index === 0}
      isLastRail={index === data.length - 1}
      onItemPress={handleItemPress}
    />
  );
});

export default RailRenderer;
