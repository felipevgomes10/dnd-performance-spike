import { type CSSProperties,memo } from 'react';

import { type AnimateLayoutChanges,defaultAnimateLayoutChanges, useSortable } from '@dnd-kit/sortable';

import type { SortableItemProps } from '@/dnd-kit/components/sortable-item/sortable-item.types';

// Optimized animation control - only animate when not dragging
const animateLayoutChanges: AnimateLayoutChanges = (args) => {
  const { isSorting, wasDragging } = args;

  if (isSorting || wasDragging) {
    return defaultAnimateLayoutChanges(args);
  }

  return true;
};

function SortableItemComponent({ item }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: item.id,
    animateLayoutChanges,
    transition: {
      duration: 200,
      easing: 'ease',
    },
  });

  const style: CSSProperties = {
    // Use translate3d for GPU acceleration
    transform: transform
      ? `translate3d(${String(Math.round(transform.x))}px, ${String(Math.round(transform.y))}px, 0) scaleX(${String(transform.scaleX)}) scaleY(${String(transform.scaleY)})`
      : undefined,
    transition: transition ?? 'transform 200ms ease',
    opacity: isDragging ? 0.4 : 1,
    // Force GPU acceleration
    willChange: isDragging ? 'transform' : 'auto',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${item.color} p-4 rounded-lg border-2 cursor-move select-none`}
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

// Memoize to prevent unnecessary re-renders
export const SortableItem = memo(SortableItemComponent);

