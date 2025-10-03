import type { PerformanceMetrics } from '@/types';

interface PerformanceStatsProps {
  metrics: PerformanceMetrics;
  listSize: number;
}

export function PerformanceStats({ metrics, listSize }: PerformanceStatsProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">Performance Metrics</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <MetricCard
          label="List Size"
          value={listSize.toFixed()}
          suffix="items"
        />
        <MetricCard
          label="Initial Render"
          value={metrics.renderTime}
          suffix="ms"
          highlight={metrics.renderTime > 100}
        />
        <MetricCard
          label="Drag Duration"
          value={metrics.totalDragTime}
          suffix="ms"
          highlight={metrics.totalDragTime > 50}
        />
        <MetricCard
          label="Reorder Time"
          value={metrics.reorderTime}
          suffix="ms"
          highlight={metrics.reorderTime > 50}
        />
        <MetricCard
          label="Drag Duration + Reorder Time"
          value={metrics.totalDragTime > 0 && metrics.reorderTime > 0 ? metrics.totalDragTime + metrics.reorderTime : 0}
          suffix="ms"
          highlight={metrics.totalDragTime + metrics.reorderTime > 100}
        />
        <MetricCard
          label="Drag Operations"
          value={metrics.totalDragTime > 0 ? '1' : '0'}
          suffix=""
        />
      </div>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: number | string;
  suffix: string;
  highlight?: boolean;
}

function MetricCard({ label, value, suffix, highlight = false }: MetricCardProps) {
  const formattedValue = typeof value === 'number' ? value.toFixed(2) : value;
  
  return (
    <div className={`p-3 rounded border ${highlight ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'}`}>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className={`text-2xl font-bold ${highlight ? 'text-red-600' : 'text-gray-900'}`}>
        {formattedValue} <span className="text-sm font-normal text-gray-500">{suffix}</span>
      </p>
    </div>
  );
}

