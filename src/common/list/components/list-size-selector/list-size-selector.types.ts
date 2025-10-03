import type { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';

export interface ListSizeSelectorProps {
  selectedSize: ListSize;
  onSizeChange: (size: ListSize) => void;
}

