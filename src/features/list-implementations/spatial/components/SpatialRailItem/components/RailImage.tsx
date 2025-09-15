import React, { useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { RailItem, RailOrientation } from '../../../../shared/types/listTypes';
import { styles } from '../styles';

'use memo';

interface RailImageProps {
  item: RailItem;
  orientation: RailOrientation;
  isFocused: boolean;
}

const RailImage: React.FC<RailImageProps> = ({
  item,
  orientation,
  isFocused,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const isLandscape = orientation === 'landscape';

  const handleLoadStart = () => {
    setIsLoading(true);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    console.warn(`[SPATIAL RAIL ITEM] Failed to load image: ${item.imageUrl}`);
  };

  return (
    <FastImage
      source={{ 
        uri: item.imageUrl,
        priority: isFocused ? FastImage.priority.high : FastImage.priority.normal,
      }}
      style={[
        isLandscape ? styles.imageLandscape : styles.image,
        isLoading && styles.imageLoading,
        isFocused && styles.imageFocused,
      ]}
      resizeMode={FastImage.resizeMode.cover}
      onLoadStart={handleLoadStart}
      onLoad={handleLoad}
      onError={handleError}
    />
  );
};

export default RailImage;
