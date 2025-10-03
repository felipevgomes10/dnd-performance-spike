export interface VisibleRange {
  start: number;
  end: number;
}

export interface CalculateVisibleRangeParams {
  scrollTop: number;
  totalItems: number;
  itemHeight: number;
  containerHeight: number;
  overscan: number;
}

