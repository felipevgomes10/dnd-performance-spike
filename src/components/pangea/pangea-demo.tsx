import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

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
  const parentRef = useRef<HTMLDivElement>(null);
  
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

  // Enable virtualization for -virt list sizes
  const shouldVirtualize = listSize === 'xlarge-virt' || listSize === 'xxlarge-virt';
  const [scrollTop, setScrollTop] = useState(0);

  // Simple window-based virtualization that preserves DOM structure for drag and drop
  const itemHeight = 68; // Approximate height including gap
  const containerHeight = 600;
  const overscan = 3;
  
  const visibleRange = useMemo(() => {
    if (!shouldVirtualize) {
      return { start: 0, end: items.length };
    }
    
    const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const end = Math.min(items.length, start + visibleCount + overscan * 2);
    
    return { start, end };
  }, [shouldVirtualize, scrollTop, items.length]);

  const visibleItems = useMemo(() => {
    if (!shouldVirtualize) return items;
    return items.slice(visibleRange.start, visibleRange.end);
  }, [items, shouldVirtualize, visibleRange]);

  const paddingTop = shouldVirtualize ? visibleRange.start * itemHeight : 0;
  const paddingBottom = shouldVirtualize ? (items.length - visibleRange.end) * itemHeight : 0;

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
    () => {
      const itemsToRender = shouldVirtualize ? visibleItems : items;
      const startIndex = shouldVirtualize ? visibleRange.start : 0;
      
      return itemsToRender.map((item: ListItem, idx: number) => (
        <DraggableItem key={item.id} item={item} index={startIndex + idx} />
      ));
    },
    [items, visibleItems, shouldVirtualize, visibleRange.start]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">@hello-pangea/dnd Demo</h2>
        <ListSizeSelector selectedSize={listSize} onSizeChange={handleSizeChange} />
      </div>

      <PerformanceStats metrics={metrics} listSize={items.length} />

      {shouldVirtualize && (
        <div className="text-sm text-blue-600 bg-blue-50 border border-blue-200 rounded px-3 py-2">
          ⚡ Virtualization enabled - Rendering {visibleRange.end - visibleRange.start} of {items.length} items
        </div>
      )}

      <div 
        ref={parentRef}
        className="bg-white rounded-lg border border-gray-200 p-6 max-h-[600px] overflow-y-auto"
        onScroll={(e) => {
          if (shouldVirtualize) {
            setScrollTop(e.currentTarget.scrollTop);
          }
        }}
      >
        <DragDropContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <Droppable droppableId="list">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2"
              >
                {shouldVirtualize && paddingTop > 0 && (
                  <div style={{ height: `${String(paddingTop)}px` }} />
                )}
                {itemsList}
                {shouldVirtualize && paddingBottom > 0 && (
                  <div style={{ height: `${String(paddingBottom)}px` }} />
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
}

