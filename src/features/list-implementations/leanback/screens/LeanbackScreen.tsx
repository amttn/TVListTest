import React, { useCallback, useMemo } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import LeanbackTVList from '../../../../components/LeanbackTVList';
import { generateSpatialData } from '../../spatial/data/dataGenerator';
import { convertSpatialDataToLeanback } from '../../../../components/LeanbackTVList/utils';

const LeanbackScreen: React.FC = () => {
  const spatialData = useMemo(() => generateSpatialData(), []);
  const leanbackData = useMemo(() => convertSpatialDataToLeanback(spatialData), [spatialData]);

  const handleItemClick = useCallback((railIndex: number, itemIndex: number, itemId: string, railTitle: string) => {
    Alert.alert(
      'Item Clicked',
      `Rail: ${railTitle}\nItem ID: ${itemId}\nRail Index: ${railIndex}\nItem Index: ${itemIndex}`,
      [{ text: 'OK' }]
    );
    console.log('Leanback item clicked:', { railIndex, itemIndex, itemId, railTitle });
  }, []);

  const handleItemFocus = useCallback((railIndex: number, itemIndex: number, itemId: string, railTitle: string) => {
    console.log('Leanback item focused:', { railIndex, itemIndex, itemId, railTitle });
  }, []);

  return (
    <View style={styles.container}>
      <LeanbackTVList
        data={leanbackData}
        onItemClick={handleItemClick}
        onItemFocus={handleItemFocus}
        style={styles.leanbackList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  leanbackList: {
    flex: 1,
  },
});

export default LeanbackScreen;
