import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { tvNormalize, useKeyPressDebouncer } from '../../../shared';

'use memo';

interface ExampleOption {
  title: string;
  description: string;
  screen: string;
  color: string;
}

const examples: ExampleOption[] = [
  {
    title: 'FlatList Example',
    description: 'Standard React Native FlatList with TV optimizations',
    screen: 'FlatList',
    color: '#2196F3',
  },
  {
    title: 'FlashList Example',
    description: 'High-performance FlashList by Shopify',
    screen: 'FlashList',
    color: '#FF9800',
  },
  {
    title: 'Spatial Navigation',
    description: 'Advanced TV navigation with react-tv-space-navigation',
    screen: 'Spatial',
    color: '#4CAF50',
  },
];

const HomeScreen: React.FC = () => {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const navigation = useNavigation();
  
  // Initialize key press debouncer for TV remote
  useKeyPressDebouncer({
    debounceTimeInMs: 150,
  });

  const handlePress = (screen: string) => {
    navigation.navigate(screen as never);
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TV List Examples</Text>
        <Text style={styles.subtitle}>
          Choose an implementation to explore different list performance and navigation patterns
        </Text>
      </View>
      
      <View style={styles.examplesContainer}>
        {examples.map((example, index) => {
          const isFocused = focusedIndex === index;
          
          return (
            <Pressable
              key={example.screen}
              style={({ pressed }) => [
                styles.exampleCard,
                isFocused && [
                  styles.exampleCardFocused,
                  { borderColor: example.color }
                ],
                pressed && styles.exampleCardPressed,
              ]}
              onPress={() => handlePress(example.screen)}
              onFocus={() => handleFocus(index)}
              focusable={true}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={example.title}
            >
              <View style={[
                styles.colorIndicator, 
                { backgroundColor: example.color },
              ]} />
              
              <View style={styles.exampleContent}>
                <Text style={styles.exampleTitle}>
                  {example.title}
                </Text>
                <Text style={styles.exampleDescription}>
                  {example.description}
                </Text>
              </View>
              
              <Text style={[
                styles.arrowIndicator,
                { color: example.color },
              ]}>
                →
              </Text>
            </Pressable>
          );
        })}
      </View>
      
      <Text style={styles.instructions}>
        Use your TV remote to navigate • ↑↓ Navigate • ✓ Select
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: tvNormalize(40),
  },
  header: {
    marginBottom: tvNormalize(40),
    alignItems: 'center',
  },
  title: {
    fontSize: tvNormalize(48),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: tvNormalize(16),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: tvNormalize(20),
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: tvNormalize(28),
    maxWidth: tvNormalize(800),
  },
  examplesContainer: {
    marginBottom: tvNormalize(60),
    gap: tvNormalize(20),
  },
  exampleCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: tvNormalize(12),
    padding: tvNormalize(32),
    borderWidth: tvNormalize(2),
    borderColor: '#333333',
    flexDirection: 'row',
    alignItems: 'center',
  },
  exampleCardFocused: {
    borderWidth: tvNormalize(4),
    backgroundColor: '#252525',
  },
  exampleCardPressed: {
    opacity: 0.8,
  },
  colorIndicator: {
    width: tvNormalize(8),
    height: tvNormalize(60),
    borderRadius: tvNormalize(4),
    marginRight: tvNormalize(24),
  },
  exampleContent: {
    flex: 1,
  },
  exampleTitle: {
    fontSize: tvNormalize(24),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: tvNormalize(8),
  },
  exampleDescription: {
    fontSize: tvNormalize(16),
    color: '#CCCCCC',
    lineHeight: tvNormalize(22),
  },
  arrowIndicator: {
    fontSize: tvNormalize(32),
    color: '#4CAF50',
    marginLeft: tvNormalize(24),
  },
  instructions: {
    fontSize: tvNormalize(16),
    color: '#888888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default HomeScreen;
