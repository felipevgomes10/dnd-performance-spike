import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { ListItem } from '@/types';

interface SortableItemProps {
  item: ListItem;
}

export function SortableItem({ item }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${item.color} p-4 rounded-lg border-2 cursor-move select-none ${
        isDragging ? 'opacity-50 shadow-lg scale-105' : 'hover:shadow-md'
      } transition-all`}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium text-gray-800">{item.content}</span>
        <span className="text-sm text-gray-500">ID: {item.id}</span>
      </div>
    </div>
  );
}

