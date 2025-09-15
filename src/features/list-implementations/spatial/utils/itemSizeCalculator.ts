import { tvNormalize } from '../../../../shared';
import { ListItemData } from '../../shared/types/listTypes';

/**
 * Calculate rail height based on item orientation and content
 * @param item - The rail data item
 * @param index - Index of the rail
 * @returns Height of the rail including title and margins
 */
export const itemSizeCalculator = (item: unknown): number => {
  const railData = item as ListItemData;
  
  // Rail title height and margins (consistent across orientations)
  const titleHeight = tvNormalize(38);  // RAIL_TITLE_HEIGHT
  const titleMargin = tvNormalize(14);  // MARGIN_BETWEEN_TITLE_AND_RAIL
  const railBottomMargin = tvNormalize(20); // MARGIN_BETWEEN_RAILS
  
  // Image heights based on orientation
  const imageHeight = railData.orientation === 'portrait' 
    ? tvNormalize(344)  // Portrait height from AstroGO
    : tvNormalize(231); // Landscape height from AstroGO
  
  // Total rail height = title + title margin + image + bottom margin
  return titleHeight + titleMargin + imageHeight + railBottomMargin;
};
