import React, { useState, useEffect } from 'react';
import { Text, View, ScrollView } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { RailProps, RailItem as RailItemType } from '../../shared/types/listTypes';
import RailItem from './RailItem';
import { styles } from './Rail.styles';

'use memo';

const Rail: React.FC<RailProps> = ({
  title,
  items,
  orientation,
  onItemPress,
}) => {
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);

  // Preload images for better performance
  useEffect(() => {
    const imagesToPreload = items.map(item => ({ uri: item.imageUrl }));
    FastImage.preload(imagesToPreload);
  }, [items]);

  const handleItemPress = (item: RailItemType) => {
    onItemPress(item, title);
  };

  const handleItemFocus = (itemId: string) => {
    setFocusedItemId(itemId);
  };

  const handleItemBlur = () => {
    setFocusedItemId(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        // Smooth scrolling configuration
        decelerationRate={0.95}
        scrollEventThrottle={16}
        snapToAlignment="start"
        // TV-optimized smooth scrolling
        bounces={false}
        bouncesZoom={false}
        alwaysBounceHorizontal={false}
        overScrollMode="never"
        // Enhanced scroll performance
        disableIntervalMomentum={true}
        pagingEnabled={false}
      >
        {items.map((item, index) => (
          <RailItem
            key={item.id}
            item={item}
            index={index}
            orientation={orientation}
            isFirst={index === 0}
            isLast={index === items.length - 1}
            isFocused={focusedItemId === item.id}
            onPress={handleItemPress}
            onFocus={handleItemFocus}
            onBlur={handleItemBlur}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default Rail;
