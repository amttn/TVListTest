import { ListItemData } from '../../features/list-implementations/shared/types/listTypes';
import { LeanbackRail, LeanbackListItem } from './LeanbackTVListNativeComponent';

export const convertSpatialDataToLeanback = (data: ListItemData[]): LeanbackRail[] => {
  return data.map(rail => ({
    id: rail.id,
    title: rail.title,
    items: rail.railItems.map(item => ({
      id: item.id,
      title: item.title,
      subtitle: `Rail: ${rail.title}`,
      imageUrl: item.imageUrl,
    })),
  }));
};
