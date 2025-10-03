import type { PerformanceMetrics } from '@/common/types/performance.types';

export interface UsePerformanceReturn {
  metrics: PerformanceMetrics;
  startRenderMeasure: () => void;
  endRenderMeasure: () => void;
  startDragMeasure: () => void;
  endDragMeasure: () => void;
  startReorderMeasure: () => void;
  endReorderMeasure: () => void;
  resetMetrics: () => void;
}

