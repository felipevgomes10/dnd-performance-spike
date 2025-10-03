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
import { useCallback, useEffect, useMemo, useState } from 'react';

import { SortableItem } from '@/components/dnd-kit/sortable-item';
import { ListSizeSelector } from '@/components/list-size-selector';
import { PerformanceStats } from '@/components/performance-stats';
import { usePerformance } from '@/hooks/use-performance';
import { LIST_SIZES, type ListSize } from '@/types';
import { generateListItems } from '@/utils/list-generator';

const dropAnimationConfig: DropAnimation = {
  duration: 250,
  easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)',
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

  const itemIds = useMemo(() => items.map((item) => item.id), [items]);
  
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

      <div className="bg-white rounded-lg border border-gray-200 p-6 max-h-[600px] overflow-y-auto">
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
              {items.map((item) => (
                <SortableItem key={item.id} item={item} />
              ))}
            </div>
          </SortableContext>
          <DragOverlay dropAnimation={dropAnimationConfig}>
            {activeItem ? (
              <div
                className={`${activeItem.color} p-4 rounded-lg border-2 cursor-move select-none shadow-2xl`}
                style={{
                  transform: 'rotate(3deg) scale(1.05)',
                }}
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

