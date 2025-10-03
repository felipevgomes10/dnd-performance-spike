import type { MetricCardProps } from '@/common/components/performance-stats/components/metric-card/metric-card.types';

export function MetricCard({ label, value, unit, highlight = false }: MetricCardProps) {
  return (
    <div
      className={`p-4 rounded-lg border-2 ${
        highlight ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
      }`}
    >
      <div className="text-sm font-medium text-gray-600">{label}</div>
      <div className={`text-2xl font-bold ${highlight ? 'text-red-600' : 'text-gray-900'}`}>
        {value.toFixed(2)}
        <span className="text-sm font-normal ml-1">{unit}</span>
      </div>
    </div>
  );
}

