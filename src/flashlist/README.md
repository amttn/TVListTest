# FlashList Implementation for Android TV

This folder contains a high-performance FlashList implementation as an alternative to the standard FlatList for Android TV applications.

## 🚀 Why FlashList?

FlashList by Shopify provides significant performance improvements over React Native's FlatList, especially important for TV applications:

- **No Blank Cells**: Eliminates blank cells during scrolling (critical for TV UX)
- **Better Performance**: Up to 10x performance improvement for large datasets
- **Memory Efficiency**: Optimized memory usage for TV devices with limited resources
- **TV Navigation**: Better suited for remote control navigation patterns

## 📁 File Structure

```
src/flashlist/
├── index.tsx           # Main CustomFlashList component
├── styles.ts           # FlashList-specific styles
├── dataGenerator.ts    # Data generation (copied from flatlist)
├── FlashListDemo.tsx   # Demo component for testing
└── README.md          # This documentation
```

## 🎯 Key Differences from FlatList

### FlashList Implementation
```typescript
<FlashList
  data={data}
  renderItem={renderItem}
  estimatedItemSize={360}  // Required: Average rail height
  drawDistance={250}       // FlashList-specific optimization
  // No getItemLayout needed - FlashList handles this automatically
/>
```

### FlatList Implementation (for comparison)
```typescript
<FlatList
  data={data}
  renderItem={renderItem}
  getItemLayout={getItemLayout}  // Manual layout calculation required
  removeClippedSubviews={true}   // Manual performance optimizations
  maxToRenderPerBatch={10}
  // ... many more manual optimizations
/>
```

## ⚙️ Configuration

### Estimated Item Size
FlashList requires an `estimatedItemSize` prop. Our implementation calculates this dynamically:

- **Portrait Rails**: 416px (title + margin + item + bottom margin)
- **Landscape Rails**: 303px (title + margin + item + bottom margin)  
- **Average Used**: ~360px for optimal performance

### TV-Specific Optimizations
```typescript
const FLASHLIST_CONFIG = {
  DRAW_DISTANCE: 250,        // Render distance outside viewport
  DECELERATION_RATE: 0.95,   // Smooth TV scrolling
  SCROLL_EVENT_THROTTLE: 16, // 60fps scroll events
};
```

## 🎮 TV Features Maintained

All existing TV features work with FlashList:
- ✅ Focus indicators (green borders)
- ✅ TV remote navigation
- ✅ Portrait/landscape rail orientations
- ✅ FastImage integration
- ✅ React Compiler optimizations
- ✅ Android TV manifest configuration

## 📊 Performance Comparison

| Feature | FlatList | FlashList |
|---------|----------|-----------|
| **Blank Cells** | Common issue | Eliminated |
| **Memory Usage** | Higher | Optimized |
| **Setup Complexity** | Manual optimizations | Automatic |
| **Large Datasets** | Performance degrades | Consistent |
| **TV Navigation** | Good | Excellent |

## 🔄 Usage

### Option 1: Replace FlatList in App.tsx
```typescript
// Change this import
import CustomFlatList from './src/flatlist';

// To this
import CustomFlashList from './src/flashlist';

// Update component usage
<CustomFlashList onRailItemPress={handleRailItemPress} />
```

### Option 2: Use Demo Component
```typescript
import FlashListDemo from './src/flashlist/FlashListDemo';

// Use in your app
<FlashListDemo />
```

## 🧪 Testing

The FlashList implementation has been:
- ✅ Successfully built with React Native
- ✅ Integrated with existing Rail components
- ✅ Configured for Android TV optimization
- ✅ Ready for deployment and testing

## 📚 References

- [FlashList Documentation](https://shopify.github.io/flash-list/docs/)
- [Performance Comparison](https://shopify.github.io/flash-list/docs/fundamentals/performant-components)
- [Migration Guide](https://shopify.github.io/flash-list/docs/migrating-to-v2)

## 🎯 Next Steps

1. **A/B Testing**: Compare FlashList vs FlatList performance on actual TV hardware
2. **Metrics**: Measure scroll performance, memory usage, and user experience
3. **Migration**: Gradually migrate from FlatList to FlashList based on results
4. **Optimization**: Fine-tune FlashList configuration for specific TV models
