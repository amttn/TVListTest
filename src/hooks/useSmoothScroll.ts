import { useRef, useCallback } from 'react';
import { FlatList, ScrollView } from 'react-native';

export const useSmoothScroll = () => {
  const flatListRef = useRef<FlatList>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const scrollToIndex = useCallback((index: number, animated: boolean = true) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated,
      viewPosition: 0.5, // Center the item
    });
  }, []);

  const scrollToOffset = useCallback((offset: number, animated: boolean = true) => {
    flatListRef.current?.scrollToOffset({
      offset,
      animated,
    });
  }, []);

  const scrollToHorizontalOffset = useCallback((offset: number, animated: boolean = true) => {
    scrollViewRef.current?.scrollTo({
      x: offset,
      y: 0,
      animated,
    });
  }, []);

  return {
    flatListRef,
    scrollViewRef,
    scrollToIndex,
    scrollToOffset,
    scrollToHorizontalOffset,
  };
};

export default useSmoothScroll;
