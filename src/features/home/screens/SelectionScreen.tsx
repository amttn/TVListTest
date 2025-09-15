import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { tvNormalize } from '../../../shared';

'use memo';

export type ListImplementation = 'flatlist' | 'flashlist' | 'spatial';

interface SelectionScreenProps {
  onSelect: (implementation: ListImplementation) => void;
}

interface ImplementationOption {
  id: ListImplementation;
  title: string;
  description: string;
  features: string[];
  status: 'stable' | 'new' | 'experimental';
}

const implementations: ImplementationOption[] = [
  {
    id: 'flatlist',
    title: 'FlatList Implementation',
    description: 'Standard React Native FlatList with manual optimizations',
    features: [
      'Manual performance optimizations',
      'Custom getItemLayout calculations', 
      'Proven stability on TV devices',
      'Focus management and navigation',
      'Comprehensive error handling'
    ],
    status: 'stable'
  },
  {
    id: 'flashlist',
    title: 'FlashList Implementation',
    description: 'High-performance FlashList by Shopify with automatic optimizations',
    features: [
      'No blank cells during scrolling',
      'Automatic layout optimizations',
      'Better memory management',
      'Enhanced TV navigation performance',
      'Built for React Native new architecture'
    ],
    status: 'new'
  },
  {
    id: 'spatial',
    title: 'Spatial Navigation',
    description: 'Advanced TV navigation using react-tv-space-navigation library',
    features: [
      'Declarative spatial navigation API',
      'Cross-platform TV support (Android TV, tvOS, Web)',
      'Automatic focus management',
      'Built-in accessibility support',
      'Advanced scroll coordination',
      'Device type detection (remote vs pointer)'
    ],
    status: 'new'
  }
];

const SelectionScreen: React.FC<SelectionScreenProps> = ({ onSelect }) => {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const handlePress = (implementation: ListImplementation) => {
    onSelect(implementation);
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  const getStatusColor = (status: ImplementationOption['status']) => {
    switch (status) {
      case 'stable': return '#4CAF50';
      case 'new': return '#2196F3';
      case 'experimental': return '#FF9800';
      default: return '#757575';
    }
  };

  const getStatusText = (status: ImplementationOption['status']) => {
    switch (status) {
      case 'stable': return 'STABLE';
      case 'new': return 'NEW';
      case 'experimental': return 'EXPERIMENTAL';
      default: return 'UNKNOWN';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TV List Implementation Selector</Text>
      <Text style={styles.subtitle}>Choose a list implementation to test</Text>
      
      <View style={styles.optionsContainer}>
        {implementations.map((impl, index) => (
          <Pressable
            key={impl.id}
            style={({ pressed }) => [
              styles.option,
              (focusedIndex === index) && styles.optionFocused,
              pressed && styles.optionPressed,
            ]}
            onPress={() => handlePress(impl.id)}
            onFocus={() => handleFocus(index)}
            onBlur={() => {}}
            focusable={true}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={`Select ${impl.title}`}
            accessibilityHint={impl.description}
          >
            <View style={styles.optionHeader}>
              <Text style={styles.optionTitle}>{impl.title}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(impl.status) }]}>
                <Text style={styles.statusText}>{getStatusText(impl.status)}</Text>
              </View>
            </View>
            
            <Text style={styles.optionDescription}>{impl.description}</Text>
            
            <View style={styles.featuresContainer}>
              {impl.features.map((feature, featureIndex) => (
                <View key={featureIndex} style={styles.featureItem}>
                  <Text style={styles.featureBullet}>•</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
            
          </Pressable>
        ))}
      </View>
      
      <Text style={styles.instructions}>
        Use your TV remote to navigate and select an implementation
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: tvNormalize(40),
    justifyContent: 'center',
  },
  title: {
    fontSize: tvNormalize(48),
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: tvNormalize(16),
  },
  subtitle: {
    fontSize: tvNormalize(24),
    color: '#CCCCCC',
    textAlign: 'center',
    marginBottom: tvNormalize(60),
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'stretch',
    gap: tvNormalize(30),
    marginBottom: tvNormalize(40),
    flexWrap: 'wrap',
  },
  option: {
    backgroundColor: '#1a1a1a',
    borderRadius: tvNormalize(12),
    padding: tvNormalize(32),
    width: tvNormalize(420),
    minHeight: tvNormalize(420),
    borderWidth: tvNormalize(2),
    borderColor: '#333333',
    position: 'relative',
  },
  optionFocused: {
    borderColor: '#4CAF50',
    borderWidth: tvNormalize(3),
    backgroundColor: '#1e1e1e',
    transform: [{ scale: 1.02 }],
  },
  optionPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: tvNormalize(16),
  },
  optionTitle: {
    fontSize: tvNormalize(28),
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
    marginRight: tvNormalize(16),
  },
  statusBadge: {
    paddingHorizontal: tvNormalize(12),
    paddingVertical: tvNormalize(6),
    borderRadius: tvNormalize(16),
  },
  statusText: {
    fontSize: tvNormalize(14),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  optionDescription: {
    fontSize: tvNormalize(18),
    color: '#CCCCCC',
    marginBottom: tvNormalize(24),
    lineHeight: tvNormalize(24),
  },
  featuresContainer: {
    flex: 1,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: tvNormalize(8),
  },
  featureBullet: {
    fontSize: tvNormalize(16),
    color: '#4CAF50',
    marginRight: tvNormalize(8),
    marginTop: tvNormalize(2),
  },
  featureText: {
    fontSize: tvNormalize(16),
    color: '#FFFFFF',
    flex: 1,
    lineHeight: tvNormalize(20),
  },
  instructions: {
    fontSize: tvNormalize(18),
    color: '#888888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default SelectionScreen;
