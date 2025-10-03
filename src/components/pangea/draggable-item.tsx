import { Draggable } from '@hello-pangea/dnd';

import type { ListItem } from '@/types';

interface DraggableItemProps {
  item: ListItem;
  index: number;
}

export function DraggableItem({ item, index }: DraggableItemProps) {
  return (
    <Draggable draggableId={item.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`${item.color} p-4 rounded-lg border-2 cursor-move select-none ${
            snapshot.isDragging ? 'opacity-50 shadow-lg scale-105' : 'hover:shadow-md'
          } transition-all`}
        >
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-800">{item.content}</span>
            <span className="text-sm text-gray-500">ID: {item.id}</span>
          </div>
        </div>
      )}
    </Draggable>
  );
}

