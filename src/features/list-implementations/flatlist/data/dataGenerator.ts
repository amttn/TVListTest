import { RailItem, ListItemData, RailOrientation } from '../../shared/types/listTypes';
import { RAIL_CONFIG } from '../../../../shared/constants';

export const generateRailItems = (railIndex: number, orientation: RailOrientation): RailItem[] => {
  const railItems: RailItem[] = [];
  
  // Portrait images for FlatList (2:3 aspect ratio - 280x420)
  const portraitImageUrls = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1418065460487-3d7063cd25c9?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=280&h=420&fit=crop',
  ];

  // Landscape images for FlatList (16:9 aspect ratio - 320x180)
  const landscapeImageUrls = [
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
  ];

  const allImageUrls = orientation === 'portrait' ? portraitImageUrls : landscapeImageUrls;
  const startIndex = (railIndex * RAIL_CONFIG.ITEMS_PER_RAIL) % allImageUrls.length;
  
  for (let i = 0; i < RAIL_CONFIG.ITEMS_PER_RAIL; i++) {
    const imageIndex = (startIndex + i) % allImageUrls.length;
    const uniqueId = railIndex * 1000 + i;
    
    railItems.push({
      id: `flatlist-rail-${railIndex}-item-${i + 1}`,
      title: `FlatList Item ${i + 1}`,
      imageUrl: `${allImageUrls[imageIndex]}&sig=fl-${uniqueId}`,
    });
  }
  return railItems;
};

export const generateFlatListData = (): ListItemData[] => {
  const data: ListItemData[] = [];
  const categories = [
    'Classic Movies', 'TV Shows', 'Documentaries', 'Music Videos', 'Sports Highlights',
    'News Programs', 'Educational Content', 'Comedy Specials', 'Drama Series', 'Action Films'
  ];
  
  // FlatList uses standard RAIL_CONFIG.TOTAL_RAILS (500)
  for (let i = 1; i <= RAIL_CONFIG.TOTAL_RAILS; i++) {
    const categoryIndex = (i - 1) % categories.length;
    const orientation: RailOrientation = i % 3 === 0 ? 'portrait' : 'landscape'; // More landscape for FlatList
    
    data.push({
      id: `flatlist-${i}`,
      title: `${categories[categoryIndex]} ${i}`,
      orientation,
      railItems: generateRailItems(i, orientation),
    });
  }
  return data;
};
