# Drag & Drop Performance Comparison

A comprehensive performance POC comparing **@dnd-kit** and **@hello-pangea/dnd** (formerly react-beautiful-dnd) with different list sizes.

## 🎯 Purpose

This project helps developers make informed decisions when choosing a drag-and-drop library by providing real-world performance metrics across different scenarios.

## 🚀 Features

- **Two Library Implementations**: Side-by-side comparison of @dnd-kit and @hello-pangea/dnd
- **Multiple List Sizes**: Test with small (10 items), medium (50 items), large (150 items), extra-large (1000 items), extra-large-virtualized (1000 items ⚡), extra-extra-large (3000 items), extra-extra-large-virtualized (3000 items ⚡), extra-extra-extra-large (50,000 items), and extra-extra-extra-large-virtualized (50,000 items ⚡)
- **Separate Virtualized List Options**: Direct comparison between standard and virtualized rendering
  - Standard options (XLarge, XXLarge, XXXLarge): Render all items
  - Virtualized options (XLarge ⚡, XXLarge ⚡, XXXLarge ⚡): Render only visible items using window-based virtualization
  - Window virtualization renders ~15-20 items instead of all items (1000-50,000)
  - Side-by-side performance comparison
  - Full drag-and-drop functionality maintained in both modes
- **URL-Based State**: Demo type and list size are stored in the URL using React Router
  - Share specific test configurations via URL (e.g., `?demo=dnd-kit&size=large`)
  - Browser history support - back/forward buttons work as expected
  - Automatic component remounting on URL parameter changes for accurate first-render metrics
- **Performance Metrics**:
  - Initial render time
  - Drag operation duration
  - Reorder time after drop
  - Total operation time
  - Visual indicators for performance issues
- **Modern Tech Stack**: React 19, TypeScript, Tailwind CSS 4, Vite, React Router
- **Best Practices**: Clean code, reusable components, proper type safety

## 📦 Installation

```bash
pnpm install
```

## 🏃‍♂️ Running the Project

```bash
# Development mode
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint

# Lint and fix
pnpm lint:fix
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── dnd-kit/           # @dnd-kit specific components
│   │   ├── dnd-kit-demo.tsx
│   │   └── sortable-item.tsx
│   ├── pangea/            # @hello-pangea/dnd specific components
│   │   ├── pangea-demo.tsx
│   │   └── draggable-item.tsx
│   ├── list-size-selector.tsx  # Reusable size selector
│   └── performance-stats.tsx   # Performance metrics display
├── hooks/
│   └── use-performance.ts     # Custom hook for performance tracking
├── types/
│   └── index.ts              # Shared TypeScript types
├── utils/
│   └── list-generator.ts     # Utility for generating test data
├── app.tsx                   # Main app component
└── main.tsx                 # Entry point
```

## 🎨 Code Quality

This project follows industry best practices:

- **TypeScript**: Full type safety throughout the application
- **ESLint**: Comprehensive linting rules including React-specific rules
- **Component Composition**: Small, focused, reusable components
- **Custom Hooks**: Logic extraction for reusability
- **Performance Optimization**: Proper use of `useCallback`, `useMemo`, and `useEffect`
- **Accessibility**: Keyboard navigation support for both libraries

## 📊 Performance Testing Guide

1. **Initial Render**: Measures how quickly the library can render the initial list
   - **Important**: When you change list sizes via the UI or URL, React Router's `useSearchParams` triggers a complete component remount
   - The `key` prop uses the `size` URL parameter, forcing React to unmount and remount the demo component
   - This ensures you're measuring true first-render performance, not update performance
   - All internal state, DOM nodes, and library contexts are destroyed and recreated
2. **Drag Duration**: Measures the time from drag start to drag end (user interaction time)
3. **Reorder Time**: Measures how long it takes for the list to actually reorder after dropping
   - This includes state updates and re-renders
   - Critical for understanding perceived performance
4. **Total Drag + Reorder**: The complete operation time from start to finish
5. **Red Metrics**: Indicates potential performance issues (>100ms for render, >50ms for drag/reorder, >100ms total)

### URL Parameters

The app automatically sets default URL parameters on first load:
- **demo**: `dnd-kit` or `pangea` - which library to test (default: `dnd-kit`)
- **size**: `small`, `medium`, `large`, `xlarge`, `xlarge-virt`, `xxlarge`, or `xxlarge-virt` - list size (default: `small`)

You can share specific test configurations by copying the URL:
- `http://localhost:5173/` → automatically redirects to `?demo=dnd-kit&size=small`
- `http://localhost:5173/?demo=pangea&size=xlarge` - Test Pangea with 1000 items (no virtualization)
- `http://localhost:5173/?demo=dnd-kit&size=xlarge-virt` - Test dnd-kit with 1000 items (virtualized)
- `http://localhost:5173/?demo=pangea&size=xxlarge-virt` - Test Pangea with 3000 items (virtualized)
- `http://localhost:5173/?demo=dnd-kit&size=large` - Test dnd-kit with 150 items

### Testing Scenarios

1. **Small Lists (10 items)**: Both libraries perform excellently
2. **Medium Lists (50 items)**: Good test for typical use cases
3. **Large Lists (150 items)**: Stress test to identify performance bottlenecks
4. **Extra Large Lists (1000 items)**: 
   - **XLarge**: All 1000 items rendered - stress test
   - **XLarge ⚡**: Only ~15-20 visible items rendered with padding spacers
   - Direct performance comparison between approaches
   - Tests real-world high-volume scenarios
   - Full drag-and-drop works in both modes
5. **Extra Extra Large Lists (3000 items)**: 
   - **XXLarge**: All 3000 items rendered - extreme stress test
   - **XXLarge ⚡**: Only ~15-20 visible items rendered - smooth and fast
   - Demonstrates virtualization necessity for very large lists
   - Drag-and-drop remains fully functional with virtualization

### Tips for Testing

- **Each list size change triggers a complete remount** - this simulates loading a fresh page with that list size
- **For large lists (1000+)**: Compare standard vs virtualized (⚡) options side-by-side
  - Standard (XLarge/XXLarge): See the real cost of rendering thousands of items
  - Virtualized (⚡): Experience smooth render and scroll performance
- Drag items from top to bottom for worst-case scenarios
- Test on different devices (desktop, mobile)
- Use browser DevTools Performance tab for detailed analysis
- Test with CPU throttling enabled (6x slowdown) to simulate low-end devices
- Watch the Initial Render metric - this shows the cost of mounting the entire drag-and-drop system

## 🔍 Library Comparison

### @dnd-kit

**Pros:**
- Modern, hook-based API
- Built for performance with virtualization support
- Smaller bundle size
- Better TypeScript support
- Active development
- Smooth animations with DragOverlay
- Highly customizable transitions and effects

**Cons:**
- More verbose setup
- Steeper learning curve

**Animation Features:**
- Custom drag overlay with smooth drop animations
- Cubic-bezier easing (`cubic-bezier(0.18, 0.67, 0.6, 1.22)`) for natural, bouncy movement
- Activation constraint (8px distance threshold) to prevent accidental drags
- Optimized transition duration (250ms) and timing
- Visual feedback with opacity and subtle scaling

**Performance Optimizations:**
- **GPU Acceleration**: Uses `translate3d` and `willChange: 'transform'` for hardware acceleration
- **Layout Thrashing Prevention**: `MeasuringStrategy.WhileDragging` measures only during active dragging
- **Vertical Constraint**: `restrictToVerticalAxis` modifier reduces collision detection calculations
- **Parent Boundary**: `restrictToParentElement` modifier constrains movement
- **Memoized Components**: React.memo prevents unnecessary re-renders of list items
- **Optimized Animation Control**: `animateLayoutChanges` only animates when necessary
- **Rounded Transforms**: Integer pixel values prevent sub-pixel rendering issues
- **Removed CSS Transitions**: No conflicting Tailwind transitions on draggable elements
- **Window-Based Virtualization**: Virtualized lists render only visible items (~15-20 items)
  - Scroll-based window calculation for visible range
  - Padding spacers maintain proper scroll height
  - Full drag-and-drop compatibility preserved

### @hello-pangea/dnd

**Pros:**
- Simple, intuitive API
- Great documentation
- Mature and stable
- Easier to learn
- Built-in smooth animations

**Cons:**
- Larger bundle size
- Can struggle with very large lists
- Less flexible for custom use cases

**Performance Optimizations:**
- **GPU Acceleration**: Uses `translateZ(0)` to force hardware acceleration
- **willChange Property**: Optimizes browser rendering during drag operations
- **Memoized Components**: React.memo prevents unnecessary re-renders
- **Memoized Items List**: useMemo prevents re-creating the entire list on each render
- **Removed CSS Transitions**: No conflicting Tailwind animations
- **Enhanced Opacity**: Reduced opacity (0.4) for clearer drag feedback
- **Window-Based Virtualization**: Virtualized lists render only visible items (~15-20 items)
  - Scroll-based window calculation for visible range
  - Padding spacers maintain proper scroll height
  - Full drag-and-drop compatibility preserved

## 🛠️ Technologies Used

- **React 19**: Latest React with improved performance
- **React Router 7**: Declarative routing and URL state management
- **TypeScript 5.9**: Full type safety
- **Tailwind CSS 4**: Utility-first styling
- **Vite 7**: Fast build tool
- **@dnd-kit**: Modern drag-and-drop library
- **@hello-pangea/dnd**: Mature drag-and-drop library
- **Custom Window Virtualization**: Scroll-based rendering optimization compatible with drag-and-drop

## 📝 License

MIT

## 👨‍💻 Author

Built as a performance comparison POC
