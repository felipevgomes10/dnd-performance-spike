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

export type ListSize = 'small' | 'medium' | 'large' | 'xlarge' | 'xlarge-virt' | 'xxlarge' | 'xxlarge-virt';

export const LIST_SIZES: Record<ListSize, number> = {
  small: 10,
  medium: 50,
  large: 150,
  xlarge: 1000,
  'xlarge-virt': 1000,
  xxlarge: 3000,
  'xxlarge-virt': 3000,
} as const;

