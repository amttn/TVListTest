import { useEffect } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { RailItem } from '../../../../shared/types/listTypes';

/**
 * Hook to preload images for better performance
 * @param items - Array of rail items with image URLs
 */
export const useImagePreloader = (items: RailItem[]) => {
  useEffect(() => {
    const imagesToPreload = items.map(item => ({ uri: item.imageUrl }));
    
    if (imagesToPreload.length > 0) {
      console.log(`[SPATIAL RAIL] Preloading ${imagesToPreload.length} images`);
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
