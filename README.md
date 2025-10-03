# Drag & Drop Performance Comparison

A comprehensive performance POC comparing **@dnd-kit** and **@hello-pangea/dnd** (formerly react-beautiful-dnd) with different list sizes.

## 🎯 Purpose

This project helps developers make informed decisions when choosing a drag-and-drop library by providing real-world performance metrics across different scenarios.

## 🚀 Features

- **Two Library Implementations**: Side-by-side comparison of @dnd-kit and @hello-pangea/dnd
- **Multiple List Sizes**: Test with small (10 items), medium (50 items), and large (150 items) lists
- **Performance Metrics**:
  - Initial render time
  - Drag operation duration
  - Visual indicators for performance issues
- **Modern Tech Stack**: React 19, TypeScript, Tailwind CSS 4, Vite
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
2. **Drag Duration**: Measures the time from drag start to drag end
3. **Red Metrics**: Indicates potential performance issues (>100ms for render, >50ms for drag)

### Testing Scenarios

1. **Small Lists (10 items)**: Both libraries perform excellently
2. **Medium Lists (50 items)**: Good test for typical use cases
3. **Large Lists (150 items)**: Stress test to identify performance bottlenecks

### Tips for Testing

- Drag items from top to bottom for worst-case scenarios
- Test on different devices (desktop, mobile)
- Use browser DevTools Performance tab for detailed analysis
- Test with CPU throttling enabled (6x slowdown) to simulate low-end devices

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
- Cubic-bezier easing for natural movement
- Activation constraint to prevent accidental drags
- Configurable transition duration and timing
- Visual feedback with opacity and subtle scaling

### @hello-pangea/dnd

**Pros:**
- Simple, intuitive API
- Great documentation
- Mature and stable
- Easier to learn

**Cons:**
- Larger bundle size
- Can struggle with very large lists
- Less flexible for custom use cases

## 🛠️ Technologies Used

- **React 19**: Latest React with improved performance
- **TypeScript 5.9**: Full type safety
- **Tailwind CSS 4**: Utility-first styling
- **Vite 7**: Fast build tool
- **@dnd-kit**: Modern drag-and-drop library
- **@hello-pangea/dnd**: Mature drag-and-drop library

## 📝 License

MIT

## 👨‍💻 Author

Built as a performance comparison POC
