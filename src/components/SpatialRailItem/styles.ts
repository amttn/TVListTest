import { StyleSheet } from 'react-native';
import tvNormalize from '../../utils/tvNormalize';

export const styles = StyleSheet.create({
  container: {
    marginRight: tvNormalize(12), // Match AstroGO marginRight: normalizeWidth(12)
    position: 'relative',
  },
  containerLandscape: {
    marginRight: tvNormalize(12), // Match AstroGO marginRight: normalizeWidth(12)
    justifyContent: 'center',
    position: 'relative',
  },
  first: {
    // No special margin for first item in AstroGO
  },
  last: {
    // No special margin for last item in AstroGO
  },
  focused: {
    // Enhanced focus with scale and elevation
    transform: [{ scale: 1.05 }],
    elevation: tvNormalize(8),
    shadowColor: '#00FF00',
    shadowOffset: {
      width: 0,
      height: tvNormalize(4),
    },
    shadowOpacity: 0.3,
    shadowRadius: tvNormalize(8),
  },
  active: {
    // Subtle active state when parent rail is active
    opacity: 0.9,
  },
  image: {
    width: tvNormalize(229), // Match AstroGO PORTRAIT dimensions
    height: tvNormalize(344), // Match AstroGo PORTRAIT dimensions
    borderRadius: tvNormalize(8),
    backgroundColor: '#333333', // Placeholder color while image loads
  },
  imageLandscape: {
    width: tvNormalize(411), // Match AstroGO LANDSCAPE dimensions
    height: tvNormalize(231), // Match AstroGO LANDSCAPE dimensions
    borderRadius: tvNormalize(8),
    backgroundColor: '#333333', // Placeholder color while image loads
  },
  imageFocused: {
    // Enhanced image styling when focused
    borderRadius: tvNormalize(12), // Slightly more rounded when focused
  },
  imageLoading: {
    opacity: 0.7, // Slightly transparent while loading
  },
  focusOverlay: {
    position: 'absolute',
    top: -tvNormalize(4),
    left: -tvNormalize(4),
    right: -tvNormalize(4),
    bottom: -tvNormalize(4),
    pointerEvents: 'none',
  },
  focusBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: tvNormalize(3),
    borderColor: '#00FF00',
    borderRadius: tvNormalize(12),
  },
  focusGlow: {
    position: 'absolute',
    top: -tvNormalize(2),
    left: -tvNormalize(2),
    right: -tvNormalize(2),
    bottom: -tvNormalize(2),
    borderWidth: tvNormalize(1),
    borderColor: 'rgba(0, 255, 0, 0.5)',
    borderRadius: tvNormalize(14),
  },
  activeIndicator: {
    position: 'absolute',
    top: tvNormalize(8),
    right: tvNormalize(8),
    width: tvNormalize(8),
    height: tvNormalize(8),
    borderRadius: tvNormalize(4),
    backgroundColor: '#FFD700', // Gold color for active state
  },
});
