import { RailItem, ListItemData, RailOrientation } from '../../shared/types/listTypes';
import { SPATIAL_CONFIG } from '../../../../shared/constants';

export const generateRailItems = (railIndex: number, orientation: RailOrientation): RailItem[] => {
  const railItems: RailItem[] = [];

  // Generate image URLs dynamically from appsnweb.com (2000 images available)
  const generateImageUrl = (imageNumber: number): string => {
    return `https://appsnweb.com/images/image-${imageNumber}.jpg?width=320&height=180`;
  };

  // Use dynamic image generation instead of static array
  const getImageUrl = (index: number): string => {
    // Cycle through 2000 available images
    const imageNumber = (index % 2000) + 1;
    return generateImageUrl(imageNumber);
  };

  // Generate 20 items per rail using dynamic image URLs
  for (let i = 0; i < 20; i++) {
    const globalImageIndex = (railIndex - 1) * 20 + i; // Unique index across all rails
    const uniqueId = railIndex * 1000 + i;
    
    railItems.push({
      id: `spatial-rail-${railIndex}-item-${i + 1}`,
      title: `TV Content ${i + 1}`,
      imageUrl: getImageUrl(globalImageIndex),
      verticalIndex: railIndex - 1,
      horizontalIndex: i,
    });
  }
  return railItems;
};

export const generateSpatialData = (): ListItemData[] => {
  const data: ListItemData[] = [];
  const categories = [
    'Continue Watching', 'Trending Now', 'New Releases', 'Top Picks for You', 'Recently Added',
    'Popular Movies', 'Award Winners', 'Action & Adventure', 'Comedy Movies', 'Drama Series',
    'Sci-Fi & Fantasy', 'Horror Movies', 'Documentaries', 'Kids & Family', 'International Films',
    'Classic Movies', 'Indie Films', 'Thriller Movies', 'Romance Movies', 'Crime Drama'
  ];
  
  // Spatial navigation uses SPATIAL_CONFIG.TOTAL_RAILS (50 rails for optimal TV performance)
  for (let i = 1; i <= SPATIAL_CONFIG.TOTAL_RAILS; i++) {
    const categoryIndex = (i - 1) % categories.length;
    // All rails are landscape for optimal TV viewing
    const orientation: RailOrientation = 'landscape';
    
    data.push({
      id: `spatial-${i}`,
      title: categories[categoryIndex],
      orientation,
      railItems: generateRailItems(i, orientation),
    });
  }
  return data;
};