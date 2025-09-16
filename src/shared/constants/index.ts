import tvNormalize from '../utils/tvNormalize';

// FlatList Performance Configuration
export const FLATLIST_CONFIG = {
  REMOVE_CLIPPED_SUBVIEWS: true,
  MAX_TO_RENDER_PER_BATCH: 10,
  UPDATE_CELLS_BATCHING_PERIOD: 50,
  INITIAL_NUM_TO_RENDER: 20,
  WINDOW_SIZE: 10,
  // Smooth scrolling configuration
  DECELERATION_RATE: 0.95, // Slower deceleration for smoother feel
  SCROLL_EVENT_THROTTLE: 16, // 60fps scroll events
  SNAP_TO_ALIGNMENT: 'start' as const,
} as const;

// Rail Configuration
export const RAIL_CONFIG = {
  ITEMS_PER_RAIL: 20,
  TOTAL_RAILS: 500,
} as const;

// FlashList Configuration
export const FLASHLIST_CONFIG = {
  DRAW_DISTANCE: 250, // Distance to render items outside viewport
  DECELERATION_RATE: 0.95, // Slower deceleration for smoother feel
  SCROLL_EVENT_THROTTLE: 16, // 60fps scroll events
} as const;

// Spatial Navigation Configuration
export const SPATIAL_CONFIG = {
  SCROLL_DURATION: 250, // Faster animation duration for spatial navigation scrolling
  OFFSET_FROM_START: tvNormalize(120), // Offset to keep focused item visible (matches paddingLeft)
  FOCUS_ANIMATION_DURATION: 150, // Faster focus animations
  BORDER_WIDTH: tvNormalize(3), // Focus border width
  BORDER_RADIUS: tvNormalize(12), // Focus border radius
  TOTAL_RAILS: 50, // Number of rails for spatial navigation
  // Performance optimizations
  MAX_VISIBLE_RAILS: 15, // Maximum rails to render at once
  MAX_VISIBLE_ITEMS_PER_RAIL: 10, // Maximum items per rail to render
  PRELOAD_IMAGES_COUNT: 5, // Number of images to preload per rail
} as const;
