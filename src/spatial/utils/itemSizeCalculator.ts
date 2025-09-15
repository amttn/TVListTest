import { ListItemData } from '../../types';
import tvNormalize from '../../utils/tvNormalize';

/**
 * Calculate the height of a rail item based on its orientation
 * @param item - The rail data item
 * @returns Calculated height for the rail
 */
export const calculateRailHeight = (item: ListItemData): number => {
  // Rail component dimensions (from Rail styles)
  const titleHeight = tvNormalize(38); // lineHeight from Rail styles
  const titleMargin = tvNormalize(14); // marginTop from Rail styles  
  const bottomMargin = tvNormalize(20); // marginBottom from Rail styles

  // Image dimensions based on orientation (from RailItem styles)
  const imageHeight = item.orientation === 'landscape'
    ? tvNormalize(231) // LANDSCAPE height from SpatialRailItem styles
    : tvNormalize(344); // PORTRAIT height from SpatialRailItem styles

  return titleHeight + titleMargin + imageHeight + bottomMargin;
};

/**
 * Item size calculator function for VirtualizedList
 * @param item - The item to calculate size for
 * @returns Height of the item
 */
export const itemSizeCalculator = (item: ListItemData) => calculateRailHeight(item);

export default itemSizeCalculator;
