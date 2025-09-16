import { RailItem, ListItemData, RailOrientation } from '../../shared/types/listTypes';
import { RAIL_CONFIG } from '../../../../shared/constants';

export const generateRailItems = (railIndex: number, orientation: RailOrientation): RailItem[] => {
  const railItems: RailItem[] = [];
  
  // Portrait images for FlashList (2:3 aspect ratio - 280x420)
  const portraitImageUrls = [
    'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1463453091185-61582044d556?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=280&h=420&fit=crop',
  ];

  // Landscape images for FlashList (16:9 aspect ratio - 320x180)
  const landscapeImageUrls = [
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=320&h=180&fit=crop',
  ];

  const allImageUrls = orientation === 'portrait' ? portraitImageUrls : landscapeImageUrls;
  const startIndex = (railIndex * RAIL_CONFIG.ITEMS_PER_RAIL) % allImageUrls.length;
  
  for (let i = 0; i < RAIL_CONFIG.ITEMS_PER_RAIL; i++) {
    const imageIndex = (startIndex + i) % allImageUrls.length;
    const uniqueId = railIndex * 1000 + i;
    
    railItems.push({
      id: `flashlist-rail-${railIndex}-item-${i + 1}`,
      title: `FlashList Item ${i + 1}`,
      imageUrl: `${allImageUrls[imageIndex]}&sig=fls-${uniqueId}`,
    });
  }
  return railItems;
};

export const generateFlashListData = (): ListItemData[] => {
  const data: ListItemData[] = [];
  const categories = [
    'Trending Now', 'New Releases', 'Popular Movies', 'Top Rated', 'Award Winners',
    'Blockbusters', 'Indie Films', 'International', 'Cult Classics', 'Recently Added'
  ];
  
  // FlashList uses standard RAIL_CONFIG.TOTAL_RAILS (500)
  for (let i = 1; i <= RAIL_CONFIG.TOTAL_RAILS; i++) {
    const categoryIndex = (i - 1) % categories.length;
    const orientation: RailOrientation = i % 4 === 0 ? 'portrait' : 'landscape'; // Even more landscape for FlashList
    
    data.push({
      id: `flashlist-${i}`,
      title: `${categories[categoryIndex]} ${i}`,
      orientation,
      railItems: generateRailItems(i, orientation),
    });
  }
  return data;
};
