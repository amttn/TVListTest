import React, { useMemo } from 'react';
import { generateSpatialData } from '../data/dataGenerator';
import { CustomSpatialNavProps } from '../../shared/types/listTypes';
import SpatialNavigationProvider from '../providers/SpatialNavigationProvider';
import SpatialNavigationList from './SpatialNavigationList';
import { useKeyPressDebouncer, Logger } from '../../../../shared';

'use memo';

const CustomSpatialNavigation: React.FC<CustomSpatialNavProps> = React.memo(({
  data,
}) => {
  // Memoize default data generation to avoid regenerating on every render
  const defaultData = useMemo(() => generateSpatialData(), []);
  const spatialData = data || defaultData;

  useKeyPressDebouncer({
    debounceTimeInMs: 100,
  });

  const handleRailItemPress = (verticalIndex: number, horizontalIndex: number) => {
    Logger.debug('Spatial item pressed', { verticalIndex, horizontalIndex });
  };

  const handleRailItemFocus = (verticalIndex: number, horizontalIndex: number) => {
    Logger.debug('Spatial item focused', { verticalIndex, horizontalIndex });
  };

  const handleRailItemBlur = (verticalIndex: number, horizontalIndex: number) => {
    Logger.debug('Spatial item blurred', { verticalIndex, horizontalIndex });
  };

  return (
    <SpatialNavigationProvider>
      <SpatialNavigationList
        data={spatialData}
        onItemPress={handleRailItemPress}
        onItemFocus={handleRailItemFocus}
        onItemBlur={handleRailItemBlur}
      />
    </SpatialNavigationProvider>
  );
});

export default CustomSpatialNavigation;
