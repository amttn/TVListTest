import React from 'react';
import { View } from 'react-native';
import { styles } from '../styles';

'use memo';

interface FocusIndicatorProps {
  isFocused: boolean;
}

const FocusIndicator: React.FC<FocusIndicatorProps> = ({ isFocused }) => {
  if (!isFocused) {
    return null;
  }

  return (
    <View style={styles.focusOverlay}>
      <View style={styles.focusBorder} />
      <View style={styles.focusGlow} />
    </View>
  );
};

export default FocusIndicator;
