import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { type CSSProperties } from 'react';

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
  } = useSortable({ 
    id: item.id,
    transition: {
      duration: 200,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
    },
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || 'transform 200ms cubic-bezier(0.25, 1, 0.5, 1)',
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${item.color} p-4 rounded-lg border-2 cursor-move select-none hover:shadow-md hover:scale-[1.01] active:scale-[0.98] transition-all duration-150 ease-out`}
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

