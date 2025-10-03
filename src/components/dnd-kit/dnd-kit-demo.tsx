import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
  defaultDropAnimationSideEffects,
  type DropAnimation,
  MeasuringStrategy,
  type MeasuringConfiguration,
} from '@dnd-kit/core';
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { SortableItem } from '@/components/dnd-kit/sortable-item';
import { ListSizeSelector } from '@/components/list-size-selector';
import { PerformanceStats } from '@/components/performance-stats';
import { usePerformance } from '@/hooks/use-performance';
import { LIST_SIZES, type ListSize } from '@/types';
import { generateListItems } from '@/utils/list-generator';

const dropAnimationConfig: DropAnimation = {
  duration: 200,
  easing: 'ease',
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.4',
      },
    },
  }),
};

// Optimized measuring configuration to reduce layout thrashing
const measuringConfig: MeasuringConfiguration = {
  droppable: {
    strategy: MeasuringStrategy.WhileDragging,
  },
};

interface DndKitDemoProps {
  initialSize: ListSize;
  onSizeChange: (size: ListSize) => void;
}

export function DndKitDemo({ initialSize, onSizeChange }: DndKitDemoProps) {
  const [listSize, setListSize] = useState<ListSize>(initialSize);
  const [items, setItems] = useState(() => generateListItems(LIST_SIZES[initialSize]));
  const [activeId, setActiveId] = useState<string | null>(null);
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

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const itemIds = useMemo(() => 
    shouldVirtualize ? visibleItems.map((item) => item.id) : items.map((item) => item.id),
    [items, visibleItems, shouldVirtualize]
  );
  
  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId),
    [activeId, items]
  );

  useEffect(() => {
    startRenderMeasure();
    setItems(generateListItems(LIST_SIZES[listSize]));
    // Use requestAnimationFrame to measure after render
    requestAnimationFrame(() => {
      endRenderMeasure();
    });
  }, [listSize, startRenderMeasure, endRenderMeasure]);

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      setActiveId(event.active.id as string);
      startDragMeasure();
    },
    [startDragMeasure]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      endDragMeasure();

      if (over && active.id !== over.id) {
        startReorderMeasure();
        setItems((currentItems) => {
          const oldIndex = currentItems.findIndex((item) => item.id === active.id);
          const newIndex = currentItems.findIndex((item) => item.id === over.id);
          return arrayMove(currentItems, oldIndex, newIndex);
        });
        // Measure after the reorder completes
        requestAnimationFrame(() => {
          endReorderMeasure();
        });
      }

      setActiveId(null);
    },
    [endDragMeasure, startReorderMeasure, endReorderMeasure]
  );

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
  }, []);

  const handleSizeChange = useCallback(
    (size: ListSize) => {
      setListSize(size);
      resetMetrics();
      onSizeChange(size);
    },
    [resetMetrics, onSizeChange]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">@dnd-kit Demo</h2>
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
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          measuring={measuringConfig}
          modifiers={[restrictToVerticalAxis, restrictToParentElement]}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {shouldVirtualize && paddingTop > 0 && (
                <div style={{ height: `${String(paddingTop)}px` }} />
              )}
              {(shouldVirtualize ? visibleItems : items).map((item) => (
                <SortableItem key={item.id} item={item} />
              ))}
              {shouldVirtualize && paddingBottom > 0 && (
                <div style={{ height: `${String(paddingBottom)}px` }} />
              )}
            </div>
          </SortableContext>
          <DragOverlay dropAnimation={dropAnimationConfig}>
            {activeItem ? (
              <div
                className={`${activeItem.color} p-4 rounded-lg border-2 cursor-move select-none shadow-2xl`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">{activeItem.content}</span>
                  <span className="text-sm text-gray-500">ID: {activeItem.id}</span>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}

