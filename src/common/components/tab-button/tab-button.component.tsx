import type { TabButtonProps } from '@/common/components/tab-button/tab-button.types';

export function TabButton({ active, onClick, children }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer ${
        active
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md hover:-translate-y-0.5'
      }`}
    >
      {children}
    </button>
  );
}

