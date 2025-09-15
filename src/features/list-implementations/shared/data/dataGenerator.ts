import { RailItem, ListItemData, RailOrientation } from '../types/listTypes';
import { RAIL_CONFIG } from '../../../../shared/constants';

export const generateRailItems = (railIndex: number, orientation: RailOrientation): RailItem[] => {
  const railItems: RailItem[] = [];
  
  // Portrait images (2:3 aspect ratio - 280x420)
  const portraitImageUrls = [
    // Nature & Landscapes (15 images)
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1418065460487-3d7063cd25c9?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=280&h=420&fit=crop',
    
    // Architecture & Cities (15 images)
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=280&h=420&fit=crop',
    
    // People & Portraits (15 images)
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
    
    // Abstract & Art (10 images)
    'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=280&h=420&fit=crop',
    
    // Technology & Objects (10 images)
    'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1592659762303-90081d34b277?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=280&h=420&fit=crop',
    
    // Animals & Wildlife (10 images)
    'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=280&h=420&fit=crop',
    
    // Food & Lifestyle (10 images)
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=280&h=420&fit=crop',
    
    // Sports & Action (10 images)
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=280&h=420&fit=crop',
    
    // Fashion & Style (5 images)
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=280&h=420&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=280&h=420&fit=crop',
  ];

  // Landscape images (16:9 aspect ratio - 320x180)
  const landscapeImageUrls = [
    // Nature & Landscapes (20 images)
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

    // Technology & Cities (20 images)
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=320&h=180&fit=crop',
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

    // Sports & Action (20 images)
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
    'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=320&h=180&fit=crop',
    'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=320&h=180&fit=crop',
  ];

  // Choose image pool based on orientation
  const allImageUrls = orientation === 'portrait' ? portraitImageUrls : landscapeImageUrls;
  
  // Calculate starting index for this rail to ensure unique images
  const startIndex = (railIndex * RAIL_CONFIG.ITEMS_PER_RAIL) % allImageUrls.length;
  
  for (let i = 0; i < RAIL_CONFIG.ITEMS_PER_RAIL; i++) {
    // Use different image for each item, cycling through the large pool
    const imageIndex = (startIndex + i) % allImageUrls.length;
    const uniqueId = railIndex * 1000 + i; // Ensure unique random seed
    
    railItems.push({
      id: `rail-${railIndex}-item-${i + 1}`,
      title: `Content ${i + 1}`,
      imageUrl: `${allImageUrls[imageIndex]}&sig=${uniqueId}`, // Add unique signature
    });
  }
  return railItems;
};

export const generateDefaultData = (): ListItemData[] => {
  const data: ListItemData[] = [];
  const categories = [
    'Action Movies', 'Comedy Shows', 'Drama Series', 'Documentaries', 'Kids Content',
    'Horror Films', 'Sci-Fi Series', 'Romance Movies', 'Thriller Shows', 'Animation',
    'Crime Dramas', 'Fantasy Series', 'Musical Movies', 'Sports Content', 'News Shows',
    'Travel Docs', 'Food Shows', 'Nature Films', 'History Series', 'Tech Reviews'
  ];
  
  for (let i = 1; i <= RAIL_CONFIG.TOTAL_RAILS; i++) {
    const categoryIndex = (i - 1) % categories.length;
    // Alternate between portrait and landscape orientations
    const orientation: RailOrientation = i % 2 === 1 ? 'portrait' : 'landscape';
    
    data.push({
      id: i.toString(),
      title: categories[categoryIndex],
      orientation,
      railItems: generateRailItems(i, orientation),
    });
  }
  return data;
};
