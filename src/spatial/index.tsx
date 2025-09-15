import React from 'react';
import { generateDefaultData } from './dataGenerator';
import { CustomSpatialNavProps } from '../types';
import { SpatialNavigationProvider, SpatialNavigationList } from './components';
import { useSpatialNavigation } from './hooks/useSpatialNavigation';

'use memo';

const defaultData = generateDefaultData();

const CustomSpatialNavigation: React.FC<CustomSpatialNavProps> = ({
  data = defaultData,
  onRailItemPress
}) => {
  // Initialize spatial navigation configuration
  useSpatialNavigation({
    upDownDebounceTimeInMs: 200,    // Faster for spatial navigation
    leftRightDebounceTimeInMs: 100, // Very responsive for item browsing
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
