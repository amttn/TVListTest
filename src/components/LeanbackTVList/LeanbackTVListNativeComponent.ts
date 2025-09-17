import type { ViewProps } from 'react-native';
import type { DirectEventHandler, Int32 } from 'react-native/Libraries/Types/CodegenTypes';
import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';

export interface LeanbackListItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
}

export interface LeanbackRail {
  id: string;
  title: string;
  items: LeanbackListItem[];
}

export interface OnItemClickEvent {
  readonly railIndex: Int32;
  readonly itemIndex: Int32;
  readonly itemId: string;
  readonly railTitle: string;
}

export interface OnItemFocusEvent {
  readonly railIndex: Int32;
  readonly itemIndex: Int32;
  readonly itemId: string;
  readonly railTitle: string;
}

export interface LeanbackTVListProps extends ViewProps {
  data: ReadonlyArray<LeanbackRail>;
  onItemClick?: DirectEventHandler<OnItemClickEvent>;
  onItemFocus?: DirectEventHandler<OnItemFocusEvent>;
}

export default codegenNativeComponent<LeanbackTVListProps>('LeanbackTVList');
