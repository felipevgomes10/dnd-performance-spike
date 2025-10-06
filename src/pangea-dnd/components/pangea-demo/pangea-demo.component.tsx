import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';

import { PerformanceStats } from '@/common/components/performance-stats/performance-stats.component';
import { usePerformance } from '@/common/hooks/use-performance/use-performance.hook';
import { LIST_SIZES } from '@/common/list/components/list-size-selector/constants/list-sizes.constants';
import { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';
import { ListSizeSelector } from '@/common/list/components/list-size-selector/list-size-selector.component';
import { generateListItems } from '@/common/list/utils/list-generator/list-generator.util';
import { useVirtualization } from '@/common/virtualization/hooks/use-virtualization/use-virtualization.hook';
import { DraggableItem } from '@/pangea-dnd/components/draggable-item/draggable-item.component';

import type { ListItem } from '@/common/list/types/list.types';
import type { PangeaDemoProps } from '@/pangea-dnd/components/pangea-demo/pangea-demo.types';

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
  const shouldVirtualize = listSize === ListSize.XLARGE_VIRT || listSize === ListSize.XXLARGE_VIRT || listSize === ListSize.XXXLARGE_VIRT;

  const {
    visibleRange,
    visibleItems,
    paddingTop,
    paddingBottom,
    handleScroll,
  } = useVirtualization({
    items,
    enabled: shouldVirtualize,
  });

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
    (size: typeof listSize) => {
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
          handleScroll(e.currentTarget.scrollTop);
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

