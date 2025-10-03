import { useEffect } from 'react';

import { useSearchParams } from 'react-router';

import { TabButton } from '@/common/components/tab-button/tab-button.component';
import { DEFAULT_DEMO, DEFAULT_SIZE } from '@/common/router/constants/router.constants';
import { DemoType } from '@/common/router/enums/demo-type.enum';
import { RouteQuery } from '@/common/router/enums/route-query.enum';
import { DndKitDemo } from '@/dnd-kit/components/dnd-kit-demo/dnd-kit-demo.component';
import { PangeaDemo } from '@/pangea-dnd/components/pangea-demo/pangea-demo.component';

import type { ListSize } from '@/common/list/components/list-size-selector/enums/list-size.enum';

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const demo = (searchParams.get(RouteQuery.DEMO) as DemoType | null) ?? DEFAULT_DEMO;
  const size = (searchParams.get(RouteQuery.SIZE) as ListSize | null) ?? DEFAULT_SIZE;

  // Set default URL parameters on initial load
  useEffect(() => {
    if (!searchParams.get(RouteQuery.DEMO) || !searchParams.get(RouteQuery.SIZE)) {
      setSearchParams(
        { [RouteQuery.DEMO]: DEFAULT_DEMO, [RouteQuery.SIZE]: DEFAULT_SIZE },
        { replace: true }
      );
    }
  }, [searchParams, setSearchParams]);

  const handleDemoChange = (newDemo: DemoType) => {
    setSearchParams({ [RouteQuery.DEMO]: newDemo, [RouteQuery.SIZE]: size });
  };

  const handleSizeChange = (newSize: ListSize) => {
    setSearchParams({ [RouteQuery.DEMO]: demo, [RouteQuery.SIZE]: newSize });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Drag & Drop Performance Comparison
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Compare the performance of @dnd-kit and @hello-pangea/dnd libraries with lists ranging from 10 to 3000 items.
            Test with virtualization enabled (⚡) to see dramatic performance improvements.
          </p>
        </header>

        <div className="mb-6 flex justify-center gap-4">
          <TabButton
            active={demo === DemoType.DND_KIT}
            onClick={() => { handleDemoChange(DemoType.DND_KIT); }}
          >
            @dnd-kit
          </TabButton>
          <TabButton
            active={demo === DemoType.PANGEA}
            onClick={() => { handleDemoChange(DemoType.PANGEA); }}
          >
            @hello-pangea/dnd
          </TabButton>
        </div>

        <div className="mb-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Performance Warning</h3>
          <p className="text-sm text-yellow-700">
            Lists without virtualization (XLarge and XXLarge options) render all items and may cause
            browser lag. The virtualized options (XLarge ⚡ and XXLarge ⚡) only render visible items
            for optimal performance. For production use with 1000+ items, virtualization is essential.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {demo === DemoType.DND_KIT ? (
            <DndKitDemo key={size} initialSize={size} onSizeChange={handleSizeChange} />
          ) : (
            <PangeaDemo key={size} initialSize={size} onSizeChange={handleSizeChange} />
          )}
        </div>

        <footer className="mt-8 text-center text-sm text-gray-500">
          <p>Built with React 19, TypeScript, Tailwind CSS 4, and Vite</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
