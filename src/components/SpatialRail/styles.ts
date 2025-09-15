import { StyleSheet } from 'react-native';
import tvNormalize from '../../utils/tvNormalize';

export const styles = StyleSheet.create({
  container: {
    marginBottom: tvNormalize(20), // Match AstroGO MARGIN_BETWEEN_RAILS: normalizeHeight(20)
    overflow: 'visible',
  },
  title: {
    fontSize: tvNormalize(30), // Match AstroGO normalizeFont(30)
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: tvNormalize(120), // Match AstroGO marginLeft: normalizeWidth(120)
    lineHeight: tvNormalize(38), // Match AstroGO RAIL_TITLE_HEIGHT: normalizeHeight(38)
    marginBottom: tvNormalize(14), // Match AstroGO MARGIN_BETWEEN_TITLE_AND_RAIL: normalizeHeight(14)
  },
  listContainer: {
    paddingLeft: tvNormalize(120), // Match AstroGO paddingLeft: normalizeWidth(120)
  },
});
