import React from 'react';
import { generateDefaultData } from '../../shared/data/dataGenerator';
import { CustomSpatialNavProps } from '../../shared/types/listTypes';
import SpatialNavigationProvider from '../providers/SpatialNavigationProvider';
import SpatialNavigationList from './SpatialNavigationList';
import { useKeyPressDebouncer } from '../../../../shared';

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
