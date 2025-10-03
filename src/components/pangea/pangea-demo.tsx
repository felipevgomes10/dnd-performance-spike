import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { ListSizeSelector } from '@/components/list-size-selector';
import { DraggableItem } from '@/components/pangea/draggable-item';
import { PerformanceStats } from '@/components/performance-stats';
import { usePerformance } from '@/hooks/use-performance';
import { LIST_SIZES, type ListItem, type ListSize } from '@/types';
import { generateListItems } from '@/utils/list-generator';

interface PangeaDemoProps {
  initialSize: ListSize;
  onSizeChange: (size: ListSize) => void;
}

export function PangeaDemo({ initialSize, onSizeChange }: PangeaDemoProps) {
  const [listSize, setListSize] = useState<ListSize>(initialSize);
  const [items, setItems] = useState(() => generateListItems(LIST_SIZES[initialSize]));
  const {
    metrics,
    startRenderMeasure,
    endRenderMeasure,
    startDragMeasure,
    endDragMeasure,
    startReorderMeasure,
    endReorderMeasure,
    resetMetrics,
  } = usePerformance();

  useEffect(() => {
    startRenderMeasure();
    setItems(generateListItems(LIST_SIZES[listSize]));
    // Use requestAnimationFrame to measure after render
    requestAnimationFrame(() => {
      endRenderMeasure();
    });
  }, [listSize, startRenderMeasure, endRenderMeasure]);

  const handleDragStart = useCallback(
    // initial: DragStart
    () => {
      startDragMeasure();
    },
    [startDragMeasure]
  );

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      endDragMeasure();

      if (!result.destination) {
        return;
      }

      const sourceIndex = result.source.index;
      const destinationIndex = result.destination.index;

      if (sourceIndex === destinationIndex) {
        return;
      }

      startReorderMeasure();
      setItems((currentItems) => {
        const newItems = Array.from(currentItems);
        const [removed] = newItems.splice(sourceIndex, 1);
        newItems.splice(destinationIndex, 0, removed);
        return newItems;
      });
      // Measure after the reorder completes
      requestAnimationFrame(() => {
        endReorderMeasure();
      });
    },
    [endDragMeasure, startReorderMeasure, endReorderMeasure]
  );

  const handleSizeChange = useCallback(
    (size: ListSize) => {
      setListSize(size);
      resetMetrics();
      onSizeChange(size);
    },
    [resetMetrics, onSizeChange]
  );

  // Memoize items rendering to avoid unnecessary re-renders
  const itemsList = useMemo(
    () =>
      items.map((item: ListItem, index: number) => (
        <DraggableItem key={item.id} item={item} index={index} />
      )),
    [items]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">@hello-pangea/dnd Demo</h2>
        <ListSizeSelector selectedSize={listSize} onSizeChange={handleSizeChange} />
      </div>

      <PerformanceStats metrics={metrics} listSize={items.length} />

      <div className="bg-white rounded-lg border border-gray-200 p-6 max-h-[600px] overflow-y-auto">
        <DragDropContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <Droppable droppableId="list">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2"
              >
                {itemsList}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
}

