import React, { useState, useRef, useEffect } from 'react';
import { Pressable, View, findNodeHandle } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { RailItemProps } from '../../shared/types/listTypes';
import { styles } from './RailItem.styles';

'use memo';

const RailItem: React.FC<RailItemProps> = ({
  item,
  index,
  orientation,
  isFirst,
  isLast,
  isFocused,
  onPress,
  onFocus,
  onBlur,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const isLandscape = orientation === 'landscape';
  const ref = useRef<View>(null);

  // Set native focus properties for TV navigation (AstroGo pattern)
  useEffect(() => {
    if (ref.current) {
      ref.current.setNativeProps({
        // Disable right navigation for last item (set to null like AstroGo)
        nextFocusRight: isLast ? findNodeHandle(ref.current) : null,
        // Disable left navigation for first item (set to null like AstroGo)  
        nextFocusLeft: isFirst ? findNodeHandle(ref.current) : null,
      });
    }
  }, [isFirst, isLast]);

  const handlePress = () => {
    onPress(item);
  };

  const handleFocus = () => {
    onFocus(item.id);
  };

  const handleLoadStart = () => {
    setIsLoading(true);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
  };

  return (
    <Pressable
      ref={ref}
      style={({ pressed }) => [
        isLandscape ? styles.containerLandscape : styles.container,
        pressed && styles.pressed,
        isFirst && styles.first,
        isLast && styles.last,
      ]}
      onPress={handlePress}
      onFocus={handleFocus}
      onBlur={onBlur}
    >
      <FastImage
        source={{
          uri: item.imageUrl,
          priority: FastImage.priority.high,
        }}
        style={[
          isLandscape ? styles.imageLandscape : styles.image,
          isLoading && styles.imageLoading,
        ]}
        resizeMode={FastImage.resizeMode.cover}
        onLoadStart={handleLoadStart}
        onLoad={handleLoad}
        onError={handleError}
      />
      {isFocused && <View style={styles.focusOverlay} />}
    </Pressable>
  );
};

export default RailItem;
