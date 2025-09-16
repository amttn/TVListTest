import React, { useMemo } from 'react';
import { generateSpatialData } from '../data/dataGenerator';
import { CustomSpatialNavProps } from '../../shared/types/listTypes';
import SpatialNavigationProvider from '../providers/SpatialNavigationProvider';
import SpatialNavigationList from './SpatialNavigationList';
import { useKeyPressDebouncer } from '../../../../shared/hooks/useKeyPressDebouncer';

'use memo';

const CustomSpatialNavigation: React.FC<CustomSpatialNavProps> = React.memo(({
  data,
  onRailItemPress
}) => {
  // Memoize default data generation to avoid regenerating on every render
  const defaultData = useMemo(() => generateSpatialData(), []);
  const spatialData = data || defaultData;

  useKeyPressDebouncer({
    debounceTimeInMs: 100,
  });

  return (
    <SpatialNavigationProvider>
      <SpatialNavigationList
        data={spatialData}
        onRailItemPress={onRailItemPress}
      />
    </SpatialNavigationProvider>
  );
});

export default CustomSpatialNavigation;
