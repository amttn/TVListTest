export interface RailItem {
  id: string;
  title: string;
  imageUrl: string;
  verticalIndex: number;
  horizontalIndex: number;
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
  onPress: (verticalIndex: number, horizontalIndex: number) => void;
  onFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onBlur: (verticalIndex: number, horizontalIndex: number) => void;
}

export interface RailProps {
  title: string;
  items: RailItem[];
  orientation: RailOrientation;
  onItemPress: (verticalIndex: number, horizontalIndex: number) => void;
  onItemFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onItemBlur: (verticalIndex: number, horizontalIndex: number) => void;
}

export interface CustomFlatListProps {
  data?: ListItemData[];
  onRailItemPress?: (railItem: RailItem, railTitle: string) => void;
}

export interface CustomFlashListProps {
  data?: ListItemData[];
  onRailItemPress?: (verticalIndex: number, horizontalIndex: number) => void;
  onRailItemFocus?: (verticalIndex: number, horizontalIndex: number) => void;
  onRailItemBlur?: (verticalIndex: number, horizontalIndex: number) => void;
}

// Spatial Navigation specific types
export interface CustomSpatialNavProps {
  data?: ListItemData[];
}

export interface SpatialRailProps {
  title: string;
  items: RailItem[];
  orientation: RailOrientation;
  onItemPress: (verticalIndex: number, horizontalIndex: number) => void;
  onItemFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onItemBlur: (verticalIndex: number, horizontalIndex: number) => void;
}

export interface SpatialRailItemProps {
  item: RailItem;
  orientation: RailOrientation;
  onPress: (verticalIndex: number, horizontalIndex: number) => void;
  onFocus: (verticalIndex: number, horizontalIndex: number) => void;
  onBlur: (verticalIndex: number, horizontalIndex: number) => void;
}
