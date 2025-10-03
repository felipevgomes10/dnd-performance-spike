import { useMemo, useState } from 'react';

import { VIRTUALIZATION_CONFIG } from '@/common/virtualization/constants/virtualization.constants';
import { calculateVisibleRange } from '@/common/virtualization/utils/calculate-visible-range/calculate-visible-range.util';

import type { UseVirtualizationParams, UseVirtualizationReturn } from '@/common/virtualization/hooks/use-virtualization/use-virtualization.types';


export function useVirtualization<T>({
  items,
  enabled,
  itemHeight = VIRTUALIZATION_CONFIG.ITEM_HEIGHT,
  containerHeight = VIRTUALIZATION_CONFIG.CONTAINER_HEIGHT,
  overscan = VIRTUALIZATION_CONFIG.OVERSCAN,
}: UseVirtualizationParams<T>): UseVirtualizationReturn<T> {
  const [scrollTop, setScrollTop] = useState(0);

  const visibleRange = useMemo(() => {
    if (!enabled) {
      return { start: 0, end: items.length };
    }

    return calculateVisibleRange({
      scrollTop,
      totalItems: items.length,
      itemHeight,
      containerHeight,
      overscan,
    });
  }, [enabled, scrollTop, items.length, itemHeight, containerHeight, overscan]);

  const visibleItems = useMemo(() => {
    if (!enabled) return items;
    return items.slice(visibleRange.start, visibleRange.end);
  }, [items, enabled, visibleRange]);

  const paddingTop = enabled ? visibleRange.start * itemHeight : 0;
  const paddingBottom = enabled ? (items.length - visibleRange.end) * itemHeight : 0;

  const handleScroll = (newScrollTop: number) => {
    if (enabled) {
      setScrollTop(newScrollTop);
    }
  };

  return {
    visibleRange,
    visibleItems,
    paddingTop,
    paddingBottom,
    handleScroll,
  };
}

