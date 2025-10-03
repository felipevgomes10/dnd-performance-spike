import {
  defaultDropAnimationSideEffects,
  type DropAnimation,
  type MeasuringConfiguration,
  MeasuringStrategy,
} from '@dnd-kit/core';

export const DROP_ANIMATION_CONFIG: DropAnimation = {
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

export const MEASURING_CONFIG: MeasuringConfiguration = {
  droppable: {
    strategy: MeasuringStrategy.WhileDragging,
  },
};

export const ACTIVATION_CONSTRAINT = {
  distance: 8,
} as const;

