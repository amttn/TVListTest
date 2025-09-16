import { RailItem, ListItemData, RailOrientation } from '../../shared/types/listTypes';
import { SPATIAL_CONFIG } from '../../../../shared/constants';

export const generateRailItems = (railIndex: number, orientation: RailOrientation): RailItem[] => {
  const railItems: RailItem[] = [];
  
  // High-quality landscape images for spatial navigation (16:9 aspect ratio - 320x180)
  const landscapeImageUrls = [
    // Nature & Landscapes (25 images)
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1418065460487-3d7063cd25c9?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=320&h=180&fit=crop',

    // Technology & Cities (25 images)
    'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1592659762303-90081d34b277?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=320&h=180&fit=crop',
  ];

  // For spatial navigation, we only use landscape orientation for optimal TV viewing
  const allImageUrls = landscapeImageUrls;
  const startIndex = (railIndex * 20) % allImageUrls.length; // 20 items per rail
  
  for (let i = 0; i < 20; i++) {
    const imageIndex = (startIndex + i) % allImageUrls.length;
    const uniqueId = railIndex * 1000 + i;
    
    railItems.push({
      id: `spatial-rail-${railIndex}-item-${i + 1}`,
      title: `TV Content ${i + 1}`,
      imageUrl: `${allImageUrls[imageIndex]}&sig=sp-${uniqueId}`,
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
