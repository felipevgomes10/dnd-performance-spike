import { SIZE_OPTIONS } from '@/common/list/components/list-size-selector/list-size-selector.constants';

import type { ListSizeSelectorProps } from '@/common/list/components/list-size-selector/list-size-selector.types';

export function ListSizeSelector({ selectedSize, onSizeChange }: ListSizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {SIZE_OPTIONS.map(({ key, label }) => (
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

