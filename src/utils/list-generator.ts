import type { ListItem } from '@/types';

const COLORS = [
  'bg-red-100 border-red-300',
  'bg-blue-100 border-blue-300',
  'bg-green-100 border-green-300',
  'bg-yellow-100 border-yellow-300',
  'bg-purple-100 border-purple-300',
  'bg-pink-100 border-pink-300',
  'bg-indigo-100 border-indigo-300',
  'bg-orange-100 border-orange-300',
];

export function generateListItems(count: number): ListItem[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `item-${String(index + 1)}`,
    content: `Item ${String(index + 1)}`,
    color: COLORS[index % COLORS.length],
  }));
}

