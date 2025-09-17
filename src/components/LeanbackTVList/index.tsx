import React from 'react';
import { requireNativeComponent, ViewProps } from 'react-native';
import type { LeanbackTVListProps } from './LeanbackTVListNativeComponent';

const LeanbackTVList = requireNativeComponent<LeanbackTVListProps>('LeanbackTVList');

interface TVListProps extends ViewProps {
  data: LeanbackTVListProps['data'];
  onItemClick?: (railIndex: number, itemIndex: number, itemId: string, railTitle: string) => void;
  onItemFocus?: (railIndex: number, itemIndex: number, itemId: string, railTitle: string) => void;
}

const LeanbackTVListComponent: React.FC<TVListProps> = ({ 
  data, 
  onItemClick, 
  onItemFocus, 
  ...rest 
}) => {
  const handleItemClick = (event: any) => {
    const { railIndex, itemIndex, itemId, railTitle } = event.nativeEvent;
    onItemClick?.(railIndex, itemIndex, itemId, railTitle);
  };

  const handleItemFocus = (event: any) => {
    const { railIndex, itemIndex, itemId, railTitle } = event.nativeEvent;
    onItemFocus?.(railIndex, itemIndex, itemId, railTitle);
  };

  return (
    <LeanbackTVList
      data={data}
      onItemClick={handleItemClick}
      onItemFocus={handleItemFocus}
      {...rest}
    />
  );
};

export default LeanbackTVListComponent;
