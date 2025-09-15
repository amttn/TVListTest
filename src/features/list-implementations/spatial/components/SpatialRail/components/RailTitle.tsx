import React from 'react';
import { Text } from 'react-native';
import { styles } from '../styles';

'use memo';

interface RailTitleProps {
  title: string;
}

const RailTitle: React.FC<RailTitleProps> = ({ title }) => {
  return <Text style={styles.title}>{title}</Text>;
};

export default RailTitle;
