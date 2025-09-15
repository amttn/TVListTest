import React from 'react';
import { generateDefaultData } from './dataGenerator';
import { CustomSpatialNavProps } from '../types';
import { SpatialNavigationProvider, SpatialNavigationList } from './components';
import { useKeyPressDebouncer } from '../hooks/useKeyPressDebouncer';

'use memo';

const defaultData = generateDefaultData();

const CustomSpatialNavigation: React.FC<CustomSpatialNavProps> = ({
  data = defaultData,
  onRailItemPress
}) => {
  // Initialize key press debouncer with spatial navigation optimized settings
  useKeyPressDebouncer({
    debounceTimeInMs: 300,
  });

  return (
    <SpatialNavigationProvider>
      <SpatialNavigationList
        data={data}
        onRailItemPress={onRailItemPress}
      />
    </SpatialNavigationProvider>
  );
};

export default CustomSpatialNavigation;
