import { useEffect } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { RailItem } from '../../../../shared/types/listTypes';

/**
 * Hook to preload images for better performance with throttling
 * @param items - Array of rail items with image URLs
 */
export const useImagePreloader = (items: RailItem[]) => {
  useEffect(() => {
    // Only preload first 5 images for better performance
    const imagesToPreload = items.slice(0, 5).map(item => ({ 
      uri: item.imageUrl,
      priority: FastImage.priority.normal
    }));
    
    if (imagesToPreload.length > 0) {
      FastImage.preload(imagesToPreload);
    }
  }, [items]);
};

/**
 * Preload images immediately (non-hook version)
 * @param items - Array of rail items with image URLs
 */
export const preloadImages = (items: RailItem[]) => {
  const imagesToPreload = items.map(item => ({ uri: item.imageUrl }));
  
  if (imagesToPreload.length > 0) {
    FastImage.preload(imagesToPreload);
  }
};

export default useImagePreloader;
