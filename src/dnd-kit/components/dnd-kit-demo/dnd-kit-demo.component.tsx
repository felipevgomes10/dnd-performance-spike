import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToParentElement,restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import { PerformanceStats } from '@/common/components/performance-stats/performance-stats.component';
import { usePerformance } from '@/common/hooks/use-performance/use-performance.hook';
import { LIST_SIZES } from '@/common/list/components/list-size-selector/constants/list-sizes.constants';
import { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';
import { ListSizeSelector } from '@/common/list/components/list-size-selector/list-size-selector.component';
import { generateListItems } from '@/common/list/utils/list-generator/list-generator.util';
import { reorderArray } from '@/common/list/utils/reorder-array/reorder-array.util';
import { useVirtualization } from '@/common/virtualization/hooks/use-virtualization/use-virtualization.hook';
import { SortableItem } from '@/dnd-kit/components/sortable-item/sortable-item.component';
import { ACTIVATION_CONSTRAINT, DROP_ANIMATION_CONFIG, MEASURING_CONFIG } from '@/dnd-kit/constants/dnd-kit.constants';

import type { DndKitDemoProps } from '@/dnd-kit/components/dnd-kit-demo/dnd-kit-demo.types';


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

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: ACTIVATION_CONSTRAINT,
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
          return reorderArray(currentItems, oldIndex, newIndex);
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
    (size: typeof listSize) => {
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
          handleScroll(e.currentTarget.scrollTop);
        }}
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          measuring={MEASURING_CONFIG}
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
          <DragOverlay dropAnimation={DROP_ANIMATION_CONFIG}>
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

