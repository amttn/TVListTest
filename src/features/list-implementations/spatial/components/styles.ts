import { StyleSheet } from 'react-native';
import { tvNormalize, screenDimensions } from '../../../../shared';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingTop: tvNormalize(40),
    paddingHorizontal: tvNormalize(120),
    paddingBottom: tvNormalize(20),
    backgroundColor: '#1a1a1a',
    borderBottomWidth: tvNormalize(2),
    borderBottomColor: '#333333',
  },
  headerTitle: {
    fontSize: tvNormalize(36),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: tvNormalize(8),
  },
  headerSubtitle: {
    fontSize: tvNormalize(18),
    color: '#CCCCCC',
    lineHeight: tvNormalize(24),
  },
  list: {
    width: screenDimensions.width,
    height: screenDimensions.height,
    paddingTop: tvNormalize(500),
  },
  listContainer: {
    width: screenDimensions.width,
    height: screenDimensions.height,
  },
  globalFocusOverlay: {
    position: 'absolute',
    top: tvNormalize(550), // 500px from top as requested
    left: tvNormalize(120), // 120px from left as requested
    width: tvNormalize(411), // Match landscape image width
    height: tvNormalize(231), // Match landscape image height
    pointerEvents: 'none',
  },
  globalFocusBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: tvNormalize(3),
    borderColor: '#00FF00',
    borderRadius: tvNormalize(12),
  },
  globalFocusGlow: {
    position: 'absolute',
    top: -tvNormalize(2),
    left: -tvNormalize(2),
    right: -tvNormalize(2),
    bottom: -tvNormalize(2),
    borderWidth: tvNormalize(1),
    borderColor: 'rgba(0, 255, 0, 0.5)',
    borderRadius: tvNormalize(14),
  },
});
