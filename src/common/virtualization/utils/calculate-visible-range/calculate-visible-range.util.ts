import type { CalculateVisibleRangeParams, VisibleRange } from '@/common/virtualization/utils/calculate-visible-range/calculate-visible-range.types';

export function calculateVisibleRange({
  scrollTop,
  totalItems,
  itemHeight,
  containerHeight,
  overscan,
}: CalculateVisibleRangeParams): VisibleRange {
  const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  const end = Math.min(totalItems, start + visibleCount + overscan * 2);

  return { start, end };
}

