import { useState } from 'react';

import { DndKitDemo } from '@/components/dnd-kit/dnd-kit-demo';
import { PangeaDemo } from '@/components/pangea/pangea-demo';

type DemoType = 'dnd-kit' | 'pangea';

export function App() {
  const [activeDemo, setActiveDemo] = useState<DemoType>('dnd-kit');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Drag & Drop Performance Comparison
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Compare the performance of @dnd-kit and @hello-pangea/dnd with different list sizes
          </p>
          
          <nav className="flex gap-4">
            <TabButton
              active={activeDemo === 'dnd-kit'}
              onClick={() => {
                setActiveDemo('dnd-kit');
              }}
            >
              @dnd-kit
            </TabButton>
            <TabButton
              active={activeDemo === 'pangea'}
              onClick={() => {
                setActiveDemo('pangea');
              }}
            >
              @hello-pangea/dnd
            </TabButton>
          </nav>
        </header>

        <main>
          {activeDemo === 'dnd-kit' ? <DndKitDemo /> : <PangeaDemo />}
        </main>

        <footer className="mt-12 pt-8 border-t border-gray-200">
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
      className={`px-6 py-3 rounded-lg font-semibold transition-all ${
        active
          ? 'bg-blue-600 text-white shadow-lg scale-105'
          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
      }`}
    >
      {children}
    </button>
  );
}
