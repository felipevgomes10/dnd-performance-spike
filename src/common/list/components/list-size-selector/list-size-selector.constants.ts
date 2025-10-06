import { LIST_SIZES } from '@/common/list/components/list-size-selector/constants/list-sizes.constants';
import { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';

export const SIZE_OPTIONS: { key: ListSize; label: string }[] = [
  { key: ListSize.SMALL, label: `Small (${String(LIST_SIZES[ListSize.SMALL])})` },
  { key: ListSize.MEDIUM, label: `Medium (${String(LIST_SIZES[ListSize.MEDIUM])})` },
  { key: ListSize.LARGE, label: `Large (${String(LIST_SIZES[ListSize.LARGE])})` },
  { key: ListSize.XLARGE, label: `XLarge (${String(LIST_SIZES[ListSize.XLARGE])})` },
  { key: ListSize.XLARGE_VIRT, label: `XLarge ⚡ (${String(LIST_SIZES[ListSize.XLARGE_VIRT])})` },
  { key: ListSize.XXLARGE, label: `XXLarge (${String(LIST_SIZES[ListSize.XXLARGE])})` },
  { key: ListSize.XXLARGE_VIRT, label: `XXLarge ⚡ (${String(LIST_SIZES[ListSize.XXLARGE_VIRT])})` },
  { key: ListSize.XXXLARGE, label: `XXXLarge (${String(LIST_SIZES[ListSize.XXXLARGE])})` },
  { key: ListSize.XXXLARGE_VIRT, label: `XXXLarge ⚡ (${String(LIST_SIZES[ListSize.XXXLARGE_VIRT])})` },
];

