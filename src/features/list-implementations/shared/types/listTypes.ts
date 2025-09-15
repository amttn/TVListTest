export interface RailItem {
  id: string;
  title: string;
  imageUrl: string;
}

export type RailOrientation = 'portrait' | 'landscape';

export interface ListItemData {
  id: string;
  title: string;
  orientation: RailOrientation;
  railItems: RailItem[];
}

// FlatList specific types
export interface RailItemProps {
  item: RailItem;
  index: number;
  orientation: RailOrientation;
  isFirst: boolean;
  isLast: boolean;
  isFocused: boolean;
  onPress: (item: RailItem) => void;
  onFocus: (itemId: string) => void;
  onBlur: () => void;
}

export interface RailProps {
  title: string;
  items: RailItem[];
  orientation: RailOrientation;
  onItemPress: (item: RailItem, railTitle: string) => void;
}

export interface CustomFlatListProps {
  data?: ListItemData[];
  onRailItemPress?: (railItem: RailItem, railTitle: string) => void;
}

export interface CustomFlashListProps {
  data?: ListItemData[];
  onRailItemPress?: (railItem: RailItem, railTitle: string) => void;
}

// Spatial Navigation specific types
export interface CustomSpatialNavProps {
  data?: ListItemData[];
  onRailItemPress?: (railItem: RailItem, railTitle: string) => void;
}

export interface SpatialRailProps {
  title: string;
  items: RailItem[];
  orientation: RailOrientation;
  railIndex: number;
  isFirstRail: boolean;
  isLastRail: boolean;
  onItemPress: (item: RailItem, railTitle: string) => void;
}

export interface SpatialRailItemProps {
  item: RailItem;
  index: number;
  orientation: RailOrientation;
  isFirst: boolean;
  isLast: boolean;
  onPress: (item: RailItem) => void;
}
