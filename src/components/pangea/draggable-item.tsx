import { Draggable } from '@hello-pangea/dnd';
import { memo, type CSSProperties } from 'react';

import type { ListItem } from '@/types';

interface DraggableItemProps {
  item: ListItem;
  index: number;
}

function DraggableItemComponent({ item, index }: DraggableItemProps) {
  return (
    <Draggable draggableId={item.id} index={index}>
      {(provided, snapshot) => {
        // Enhanced styles with GPU acceleration
        const style: CSSProperties = {
          ...provided.draggableProps.style,
          // Force GPU acceleration
          transform: provided.draggableProps.style?.transform 
            ? `${provided.draggableProps.style.transform} translateZ(0)`
            : 'translateZ(0)',
          // Optimize for animations
          willChange: snapshot.isDragging ? 'transform' : 'auto',
        };

        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            style={style}
            className={`${item.color} p-4 rounded-lg border-2 cursor-move select-none ${
              snapshot.isDragging ? 'opacity-40 shadow-2xl' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-800">{item.content}</span>
              <span className="text-sm text-gray-500">ID: {item.id}</span>
            </div>
          </div>
        );
      }}
    </Draggable>
  );
}

// Memoize to prevent unnecessary re-renders
export const DraggableItem = memo(DraggableItemComponent);

