import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

import { DndKitDemo } from '@/components/dnd-kit/dnd-kit-demo';
import { PangeaDemo } from '@/components/pangea/pangea-demo';
import type { ListSize } from '@/types';

type DemoType = 'dnd-kit' | 'pangea';

const DEFAULT_DEMO: DemoType = 'dnd-kit';
const DEFAULT_SIZE: ListSize = 'small';

export function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Set defaults if URL parameters are missing
  useEffect(() => {
    const demo = searchParams.get('demo');
    const size = searchParams.get('size');

    if (!demo || !size) {
      setSearchParams(
        { 
          demo: demo ?? DEFAULT_DEMO, 
          size: size ?? DEFAULT_SIZE 
        },
        { replace: true }
      );
    }
  }, [searchParams, setSearchParams]);

  const demo = (searchParams.get('demo') ?? DEFAULT_DEMO) as DemoType;
  const size = (searchParams.get('size') ?? DEFAULT_SIZE) as ListSize;

  const handleDemoChange = (newDemo: DemoType) => {
    setSearchParams({ demo: newDemo, size });
  };

  const handleSizeChange = (newSize: ListSize) => {
    setSearchParams({ demo, size: newSize });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Drag & Drop Performance Comparison
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Compare the performance of @dnd-kit and @hello-pangea/dnd with lists from 10 to 1000 items
          </p>
          
          <nav className="flex gap-4">
            <TabButton
              active={demo === 'dnd-kit'}
              onClick={() => {
                handleDemoChange('dnd-kit');
              }}
            >
              @dnd-kit
            </TabButton>
            <TabButton
              active={demo === 'pangea'}
              onClick={() => {
                handleDemoChange('pangea');
              }}
            >
              @hello-pangea/dnd
            </TabButton>
          </nav>
        </header>

        <main>
          {demo === 'dnd-kit' ? (
            <DndKitDemo key={size} initialSize={size} onSizeChange={handleSizeChange} />
          ) : (
            <PangeaDemo key={size} initialSize={size} onSizeChange={handleSizeChange} />
          )}
        </main>

        <footer className="mt-12 pt-8 border-t border-gray-200 space-y-4">
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="text-lg font-semibold mb-3 text-blue-900">Performance Testing Guide</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• <strong>Initial Render:</strong> Time taken to render the list initially</li>
              <li>• <strong>Drag Duration:</strong> Time from drag start to drag end</li>
              <li>• <strong>Red metrics:</strong> Indicate potential performance issues</li>
              <li>• Switch between list sizes to see how each library handles different loads</li>
              <li>• Try dragging items from top to bottom to test worst-case scenarios</li>
            </ul>
          </div>
          
          <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
            <h3 className="text-lg font-semibold mb-3 text-amber-900">⚠️ Large Lists (1000+ items)</h3>
            <p className="text-sm text-amber-800">
              The XLarge (1000) and XXLarge (3000) options are designed for extreme stress testing. 
              Rendering thousands of items will cause significant performance degradation. This helps identify 
              the practical limits of each library and demonstrates why virtualization (react-window, react-virtual) 
              is essential for production apps with large datasets.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({ active, onClick, children }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer ${
        active
          ? 'bg-blue-600 text-white shadow-lg scale-105'
          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md hover:scale-102'
      }`}
    >
      {children}
    </button>
  );
}
