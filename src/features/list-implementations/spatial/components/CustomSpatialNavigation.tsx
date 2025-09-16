import React from 'react';
import { generateSpatialData } from '../data/dataGenerator';
import { CustomSpatialNavProps } from '../../shared/types/listTypes';
import SpatialNavigationProvider from '../providers/SpatialNavigationProvider';
import SpatialNavigationList from './SpatialNavigationList';
import { useKeyPressDebouncer } from '../../../../shared/hooks/useKeyPressDebouncer';

'use memo';

const defaultData = generateSpatialData();

const CustomSpatialNavigation: React.FC<CustomSpatialNavProps> = ({
  data = defaultData,
  onRailItemPress
}) => {

  useKeyPressDebouncer({
    debounceTimeInMs: 100,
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
