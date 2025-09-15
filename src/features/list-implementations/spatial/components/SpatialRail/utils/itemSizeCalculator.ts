import { RailOrientation } from '../../../../shared/types/listTypes';
import { tvNormalize } from '../../../../../../shared';

/**
 * Calculate item size for horizontal rail based on orientation
 * @param orientation - Portrait or landscape orientation
 * @returns Item size including width and margin
 */
export const calculateItemSize = (orientation: RailOrientation): number => {
  const baseWidth = orientation === 'portrait'
    ? tvNormalize(229)  // AstroGO portrait width
    : tvNormalize(411); // AstroGO landscape width
  
  const marginRight = tvNormalize(12); // AstroGO margin
  
  return baseWidth + marginRight;
};

/**
 * Get item size calculator function for a specific orientation
 * @param orientation - Rail orientation
 * @returns Function that returns item size
 */
export const getItemSizeCalculator = (orientation: RailOrientation) => {
  return () => calculateItemSize(orientation);
};

export default calculateItemSize;
