import { StyleSheet } from 'react-native';
import tvNormalize from '../../utils/tvNormalize';

export const styles = StyleSheet.create({
  container: {
    marginBottom: tvNormalize(20), // Match AstroGo MARGIN_BETWEEN_RAILS: normalizeHeight(20)
    overflow: 'visible',
  },
  title: {
    fontSize: tvNormalize(30), // Match AstroGo normalizeFont(30)
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: tvNormalize(120), // Match AstroGo marginLeft: normalizeWidth(120)
    lineHeight: tvNormalize(38), // Match AstroGo RAIL_TITLE_HEIGHT: normalizeHeight(38)
  },
  scrollView: {
    flexGrow: 0,
  },
  content: {
    paddingLeft: tvNormalize(120), // Match AstroGo paddingLeft: normalizeWidth(120)
    marginTop: tvNormalize(14), // Match AstroGo MARGIN_BETWEEN_TITLE_AND_RAIL: normalizeHeight(14)
  },
});
