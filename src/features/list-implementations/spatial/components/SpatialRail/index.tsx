import React, { useCallback } from 'react';
import { View } from 'react-native';
import { SpatialRailProps, RailItem as RailItemType } from '../../../shared/types/listTypes';
import { RailTitle, RailItemList } from './components';
import { useImagePreloader } from './utils/imagePreloader';
import { styles } from './styles';

'use memo';

const SpatialRail: React.FC<SpatialRailProps> = React.memo(({
  title,
  items,
  orientation,
  railIndex,
  isFirstRail,
  isLastRail,
  onItemPress,
}) => {
  // Preload images for better performance
  useImagePreloader(items);

  const handleItemPress = useCallback((item: RailItemType) => {
    onItemPress(item, title);
  }, [onItemPress, title]);

  return (
    <View style={styles.container}>
      <RailTitle title={title} />
      <RailItemList
        items={items}
        orientation={orientation}
        onItemPress={handleItemPress}
      />
    </View>
  );
});

export default SpatialRail;
