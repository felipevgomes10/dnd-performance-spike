import type { ListItem } from '@/common/list/types/list.types';

const COLORS = [
  'bg-blue-100',
  'bg-green-100',
  'bg-yellow-100',
  'bg-purple-100',
  'bg-pink-100',
  'bg-indigo-100',
] as const;

export function generateListItems(count: number): ListItem[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `item-${String(index + 1)}`,
    content: `Item ${String(index + 1)}`,
    color: COLORS[index % COLORS.length],
  }));
}

