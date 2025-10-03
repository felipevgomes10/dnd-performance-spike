export interface ListItem {
  id: string;
  content: string;
  color: string;
}

export interface PerformanceMetrics {
  renderTime: number;
  dragStartTime: number;
  dragEndTime: number;
  totalDragTime: number;
  reorderTime: number;
}

export type ListSize = 'small' | 'medium' | 'large' | 'xlarge';

export const LIST_SIZES: Record<ListSize, number> = {
  small: 10,
  medium: 50,
  large: 150,
  xlarge: 1000,
} as const;

