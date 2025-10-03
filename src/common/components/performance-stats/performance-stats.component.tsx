import { MetricCard } from '@/common/components/performance-stats/components/metric-card/metric-card.component';

import type { PerformanceStatsProps } from '@/common/components/performance-stats/performance-stats.types';

export function PerformanceStats({ metrics, listSize }: PerformanceStatsProps) {
  const totalTime = metrics.totalDragTime + metrics.reorderTime;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <MetricCard
          label="List Size"
          value={listSize}
          unit="items"
        />
        <MetricCard
          label="Initial Render"
          value={metrics.renderTime}
          unit="ms"
          highlight={metrics.renderTime > 100}
        />
        <MetricCard
          label="Drag Time"
          value={metrics.totalDragTime}
          unit="ms"
          highlight={metrics.totalDragTime > 50}
        />
        <MetricCard
          label="Reorder Time"
          value={metrics.reorderTime}
          unit="ms"
          highlight={metrics.reorderTime > 50}
        />
        <MetricCard
          label="Total Drag + Reorder"
          value={totalTime}
          unit="ms"
          highlight={totalTime > 100}
        />
        <div className="p-4 rounded-lg border-2 border-blue-200 bg-blue-50">
          <div className="text-sm font-medium text-blue-600">Status</div>
          <div className="text-2xl font-bold text-blue-600">
            {metrics.totalDragTime > 0 ? '✓' : '○'}
            <span className="text-sm font-normal ml-1">
              {metrics.totalDragTime > 0 ? 'Measured' : 'Pending'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

