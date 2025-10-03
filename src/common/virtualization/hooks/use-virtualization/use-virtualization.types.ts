import type { ListItem } from '@/common/list/types/list.types';
import type { VisibleRange } from '@/common/virtualization/utils/calculate-visible-range/calculate-visible-range.types';

export interface UseVirtualizationParams<T = ListItem> {
  items: T[];
  enabled: boolean;
  itemHeight?: number;
  containerHeight?: number;
  overscan?: number;
}

export interface UseVirtualizationReturn<T = ListItem> {
  visibleRange: VisibleRange;
  visibleItems: T[];
  paddingTop: number;
  paddingBottom: number;
  handleScroll: (scrollTop: number) => void;
}

