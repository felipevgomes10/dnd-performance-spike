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
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map(({ key, label }) => (
        <button
          type="button"
          key={key}
          onClick={() => { onSizeChange(key); }}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedSize === key
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

