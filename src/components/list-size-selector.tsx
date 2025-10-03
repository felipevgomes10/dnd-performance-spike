import { LIST_SIZES, type ListSize } from '@/types';

interface ListSizeSelectorProps {
  selectedSize: ListSize;
  onSizeChange: (size: ListSize) => void;
}

export function ListSizeSelector({ selectedSize, onSizeChange }: ListSizeSelectorProps) {
  const sizes: { key: ListSize; label: string }[] = [
    { key: 'small', label: `Small (${String(LIST_SIZES.small)})` },
    { key: 'medium', label: `Medium (${String(LIST_SIZES.medium)})` },
    { key: 'large', label: `Large (${String(LIST_SIZES.large)})` },
    { key: 'xlarge', label: `XLarge (${String(LIST_SIZES.xlarge)})` },
    { key: 'xlarge-virt', label: `XLarge ⚡ (${String(LIST_SIZES['xlarge-virt'])})` },
    { key: 'xxlarge', label: `XXLarge (${String(LIST_SIZES.xxlarge)})` },
    { key: 'xxlarge-virt', label: `XXLarge ⚡ (${String(LIST_SIZES['xxlarge-virt'])})` },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map(({ key, label }) => (
        <button
          type="button"
          key={key}
          onClick={() => { onSizeChange(key); }}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer ${
            selectedSize === key
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm hover:-translate-y-0.5'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

