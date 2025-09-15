import { StyleSheet } from 'react-native';
import tvNormalize from '../utils/tvNormalize';
import screenDimensions from '../utils/screenDimensions';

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
  },
  listContainer: {
    width: screenDimensions.width,
    height: screenDimensions.height,
  },
});
