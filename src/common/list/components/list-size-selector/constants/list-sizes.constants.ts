import { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';

export const LIST_SIZES: Record<ListSize, number> = {
  [ListSize.SMALL]: 10,
  [ListSize.MEDIUM]: 50,
  [ListSize.LARGE]: 150,
  [ListSize.XLARGE]: 1000,
  [ListSize.XLARGE_VIRT]: 1000,
  [ListSize.XXLARGE]: 3000,
  [ListSize.XXLARGE_VIRT]: 3000,
  [ListSize.XXXLARGE]: 50000,
  [ListSize.XXXLARGE_VIRT]: 50000,
} as const;

