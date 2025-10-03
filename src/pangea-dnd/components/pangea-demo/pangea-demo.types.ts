import type { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';

export interface PangeaDemoProps {
  initialSize: ListSize;
  onSizeChange: (size: ListSize) => void;
}

