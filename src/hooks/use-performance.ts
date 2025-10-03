import { useCallback, useRef, useState } from 'react';

import type { PerformanceMetrics } from '@/types';

export function usePerformance() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    renderTime: 0,
    dragStartTime: 0,
    dragEndTime: 0,
    totalDragTime: 0,
    reorderTime: 0,
  });

  const dragStartTimeRef = useRef<number>(0);
  const renderStartTimeRef = useRef<number>(0);
  const reorderStartTimeRef = useRef<number>(0);

  const startRenderMeasure = useCallback(() => {
    renderStartTimeRef.current = performance.now();
  }, []);

  const endRenderMeasure = useCallback(() => {
    const renderTime = performance.now() - renderStartTimeRef.current;
    setMetrics((prev) => ({ ...prev, renderTime }));
  }, []);

  const startDragMeasure = useCallback(() => {
    dragStartTimeRef.current = performance.now();
    const dragStartTime = performance.now();
    setMetrics((prev) => ({ ...prev, dragStartTime }));
  }, []);

  const endDragMeasure = useCallback(() => {
    const dragEndTime = performance.now();
    const totalDragTime = dragEndTime - dragStartTimeRef.current;
    setMetrics((prev) => ({
      ...prev,
      dragEndTime,
      totalDragTime,
    }));
  }, []);

  const startReorderMeasure = useCallback(() => {
    reorderStartTimeRef.current = performance.now();
  }, []);

  const endReorderMeasure = useCallback(() => {
    const reorderTime = performance.now() - reorderStartTimeRef.current;
    setMetrics((prev) => ({
      ...prev,
      reorderTime,
    }));
  }, []);

  const resetMetrics = useCallback(() => {
    setMetrics({
      renderTime: 0,
      dragStartTime: 0,
      dragEndTime: 0,
      totalDragTime: 0,
      reorderTime: 0,
    });
  }, []);

  return {
    metrics,
    startRenderMeasure,
    endRenderMeasure,
    startDragMeasure,
    endDragMeasure,
    startReorderMeasure,
    endReorderMeasure,
    resetMetrics,
  };
}

