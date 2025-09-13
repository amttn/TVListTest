import { StyleSheet } from 'react-native';
import tvNormalize from '../../utils/tvNormalize';

export const styles = StyleSheet.create({
  container: {
    marginRight: tvNormalize(12), // Match AstroGo marginRight: normalizeWidth(12)
  },
  containerLandscape: {
    marginRight: tvNormalize(12), // Match AstroGo marginRight: normalizeWidth(12)
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  focused: {
    // No direct styling - focus overlay handles visual feedback
  },
  focusOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: tvNormalize(2),
    borderColor: '#00FF00',
    borderRadius: tvNormalize(8),
    pointerEvents: 'none', // Allow touches to pass through
  },
  first: {
    // No special margin for first item in AstroGo
  },
  last: {
    // No special margin for last item in AstroGo
  },
  image: {
    width: tvNormalize(229), // Match AstroGo PORTRAIT dimensions
    height: tvNormalize(344), // Match AstroGo PORTRAIT dimensions
    borderRadius: tvNormalize(8),
    backgroundColor: '#333333', // Placeholder color while image loads
  },
  imageLandscape: {
    width: tvNormalize(411), // Match AstroGo LANDSCAPE dimensions
    height: tvNormalize(231), // Match AstroGo LANDSCAPE dimensions
    borderRadius: tvNormalize(8),
    backgroundColor: '#333333', // Placeholder color while image loads
  },
  imageFocused: {
    // No additional styling needed for focused image
  },
  imageLoading: {
    opacity: 0.7, // Slightly transparent while loading
  },
});
