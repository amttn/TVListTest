import React from 'react';
import {
  SpatialNavigationRoot,
  SpatialNavigationDeviceTypeProvider,
} from 'react-tv-space-navigation';

'use memo';

interface SpatialNavigationProviderProps {
  children: React.ReactNode;
  isActive?: boolean;
  onDirectionHandledWithoutMovement?: () => void;
}

const SpatialNavigationProvider: React.FC<SpatialNavigationProviderProps> = ({
  children,
  isActive = true,
  onDirectionHandledWithoutMovement,
}) => {
  const handleDirectionWithoutMovement = () => {
    console.log('[SPATIAL] Direction handled without movement');
    onDirectionHandledWithoutMovement?.();
  };

  return (
    <SpatialNavigationDeviceTypeProvider>
      <SpatialNavigationRoot
        isActive={isActive}
        onDirectionHandledWithoutMovement={handleDirectionWithoutMovement}
      >
        {children}
      </SpatialNavigationRoot>
    </SpatialNavigationDeviceTypeProvider>
  );
};

export default SpatialNavigationProvider;
