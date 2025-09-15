import { RailItem, ListItemData, RailOrientation } from '../types';
import { RAIL_CONFIG, SPATIAL_CONFIG } from '../constants';

export const generateRailItems = (railIndex: number, orientation: RailOrientation): RailItem[] => {
  const railItems: RailItem[] = [];
  
  // Large pool of high-quality placeholder images for better visual testing
  const portraitImageUrls = [
    'https://picsum.photos/300/450?random=1',
    'https://picsum.photos/300/450?random=2',
    'https://picsum.photos/300/450?random=3',
    'https://picsum.photos/300/450?random=4',
    'https://picsum.photos/300/450?random=5',
    'https://picsum.photos/300/450?random=6',
    'https://picsum.photos/300/450?random=7',
    'https://picsum.photos/300/450?random=8',
    'https://picsum.photos/300/450?random=9',
    'https://picsum.photos/300/450?random=10',
    'https://picsum.photos/300/450?random=11',
    'https://picsum.photos/300/450?random=12',
    'https://picsum.photos/300/450?random=13',
    'https://picsum.photos/300/450?random=14',
    'https://picsum.photos/300/450?random=15',
    'https://picsum.photos/300/450?random=16',
    'https://picsum.photos/300/450?random=17',
    'https://picsum.photos/300/450?random=18',
    'https://picsum.photos/300/450?random=19',
    'https://picsum.photos/300/450?random=20',
  ];

  const landscapeImageUrls = [
    'https://picsum.photos/600/340?random=21',
    'https://picsum.photos/600/340?random=22',
    'https://picsum.photos/600/340?random=23',
    'https://picsum.photos/600/340?random=24',
    'https://picsum.photos/600/340?random=25',
    'https://picsum.photos/600/340?random=26',
    'https://picsum.photos/600/340?random=27',
    'https://picsum.photos/600/340?random=28',
    'https://picsum.photos/600/340?random=29',
    'https://picsum.photos/600/340?random=30',
    'https://picsum.photos/600/340?random=31',
    'https://picsum.photos/600/340?random=32',
    'https://picsum.photos/600/340?random=33',
    'https://picsum.photos/600/340?random=34',
    'https://picsum.photos/600/340?random=35',
    'https://picsum.photos/600/340?random=36',
    'https://picsum.photos/600/340?random=37',
    'https://picsum.photos/600/340?random=38',
    'https://picsum.photos/600/340?random=39',
    'https://picsum.photos/600/340?random=40',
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
      id: `spatial-rail-${railIndex}-item-${i + 1}`,
      title: `${orientation === 'portrait' ? 'Movie' : 'Show'} ${i + 1}`,
      imageUrl: `${allImageUrls[imageIndex]}&sig=${uniqueId}`, // Add unique signature
    });
  }
  return railItems;
};

export const generateDefaultData = (): ListItemData[] => {
  const data: ListItemData[] = [];
  const categories = [
    'Trending Now', 'Action Thrillers', 'Comedy Central', 'Drama Premieres', 'Kids & Family',
    'Horror Classics', 'Sci-Fi Universe', 'Romance Collection', 'Mystery & Crime', 'Animated Features',
    'International Cinema', 'Fantasy Adventures', 'Musical Favorites', 'Sports Highlights', 'News Today',
    'Travel & Discovery', 'Food & Cooking', 'Nature Documentaries', 'History Channel', 'Tech Reviews',
    'Fitness & Health', 'Educational Content', 'Gaming Shows', 'Music Videos', 'Celebrity News',
    'Reality TV', 'Live Events', 'Award Winners', 'Director\'s Cut', 'Behind the Scenes'
  ];
  
  for (let i = 1; i <= SPATIAL_CONFIG.TOTAL_RAILS; i++) {
    const categoryIndex = (i - 1) % categories.length;
    // Pattern: 3 landscape rails, then 2 portrait rails (5-rail cycle)
    const cyclePosition = (i - 1) % 5;
    const orientation: RailOrientation = cyclePosition < 3 ? 'landscape' : 'portrait';
    
    data.push({
      id: `spatial-rail-${i}`,
      title: categories[categoryIndex],
      orientation,
      railItems: generateRailItems(i, orientation),
    });
  }
  return data;
};
