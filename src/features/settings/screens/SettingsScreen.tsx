import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useKeyPressDebouncer } from '../hooks/useKeyPressDebouncer';
import tvNormalize from '../utils/tvNormalize';

'use memo';

interface SettingOption {
  id: string;
  title: string;
  description: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
}

const SettingsScreen: React.FC = () => {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [settings, setSettings] = useState({
    debounceTime: 300,
    upDownDebounce: 200,
    leftRightDebounce: 100,
  });

  // Apply current settings to key press debouncer
  useKeyPressDebouncer({
    debounceTimeInMs: settings.debounceTime,
  });

  const settingOptions: SettingOption[] = [
    {
      id: 'debounceTime',
      title: 'General Debounce Time',
      description: 'Overall key press debounce delay',
      value: settings.debounceTime,
      unit: 'ms',
      min: 0,
      max: 1000,
      step: 50,
    },
    {
      id: 'upDownDebounce',
      title: 'Up/Down Debounce Time',
      description: 'Vertical navigation debounce delay',
      value: settings.upDownDebounce,
      unit: 'ms',
      min: 0,
      max: 500,
      step: 25,
    },
    {
      id: 'leftRightDebounce',
      title: 'Left/Right Debounce Time',
      description: 'Horizontal navigation debounce delay',
      value: settings.leftRightDebounce,
      unit: 'ms',
      min: 0,
      max: 300,
      step: 25,
    },
  ];

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  const handleValueChange = (settingId: string, delta: number) => {
    const setting = settingOptions.find(s => s.id === settingId);
    if (!setting) return;

    setSettings(prev => {
      const currentValue = prev[settingId as keyof typeof prev];
      const newValue = Math.min(setting.max, Math.max(setting.min, currentValue + delta));
      
      console.log(`[SETTINGS] ${setting.title}: ${currentValue} -> ${newValue}${setting.unit}`);
      
      return {
        ...prev,
        [settingId]: newValue,
      };
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TV Navigation Settings</Text>
      <Text style={styles.subtitle}>Configure key press debouncing and navigation behavior</Text>
      
      <View style={styles.settingsContainer}>
        {settingOptions.map((setting, index) => (
          <View
            key={setting.id}
            style={[
              styles.settingItem,
              focusedIndex === index && styles.settingItemFocused,
            ]}
          >
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>{setting.title}</Text>
              <Text style={styles.settingDescription}>{setting.description}</Text>
            </View>
            
            <View style={styles.settingControls}>
              <Pressable
                style={[styles.controlButton, styles.decreaseButton]}
                onPress={() => handleValueChange(setting.id, -setting.step)}
                onFocus={() => handleFocus(index)}
                focusable={true}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel={`Decrease ${setting.title}`}
              >
                <Text style={styles.controlButtonText}>-</Text>
              </Pressable>
              
              <View style={styles.valueContainer}>
                <Text style={styles.valueText}>
                  {setting.value}{setting.unit}
                </Text>
              </View>
              
              <Pressable
                style={[styles.controlButton, styles.increaseButton]}
                onPress={() => handleValueChange(setting.id, setting.step)}
                onFocus={() => handleFocus(index)}
                focusable={true}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel={`Increase ${setting.title}`}
              >
                <Text style={styles.controlButtonText}>+</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>
      
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Current Configuration:</Text>
        <Text style={styles.infoText}>General: {settings.debounceTime}ms</Text>
        <Text style={styles.infoText}>Up/Down: {settings.upDownDebounce}ms</Text>
        <Text style={styles.infoText}>Left/Right: {settings.leftRightDebounce}ms</Text>
      </View>
      
      <Text style={styles.instructions}>
        Use your TV remote to navigate and adjust settings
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
  settingsContainer: {
    marginBottom: tvNormalize(40),
  },
  settingItem: {
    backgroundColor: '#1a1a1a',
    borderRadius: tvNormalize(12),
    padding: tvNormalize(32),
    marginBottom: tvNormalize(20),
    borderWidth: tvNormalize(2),
    borderColor: '#333333',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingItemFocused: {
    borderColor: '#4CAF50',
    borderWidth: tvNormalize(3),
    backgroundColor: '#1e1e1e',
  },
  settingInfo: {
    flex: 1,
    marginRight: tvNormalize(32),
  },
  settingTitle: {
    fontSize: tvNormalize(24),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: tvNormalize(8),
  },
  settingDescription: {
    fontSize: tvNormalize(16),
    color: '#CCCCCC',
    lineHeight: tvNormalize(20),
  },
  settingControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tvNormalize(16),
  },
  controlButton: {
    width: tvNormalize(60),
    height: tvNormalize(60),
    borderRadius: tvNormalize(30),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: tvNormalize(2),
  },
  decreaseButton: {
    backgroundColor: '#FF5722',
    borderColor: '#FF7043',
  },
  increaseButton: {
    backgroundColor: '#4CAF50',
    borderColor: '#66BB6A',
  },
  controlButtonText: {
    fontSize: tvNormalize(24),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  valueContainer: {
    minWidth: tvNormalize(120),
    alignItems: 'center',
  },
  valueText: {
    fontSize: tvNormalize(20),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  infoSection: {
    backgroundColor: '#1a1a1a',
    borderRadius: tvNormalize(12),
    padding: tvNormalize(24),
    marginBottom: tvNormalize(40),
  },
  infoTitle: {
    fontSize: tvNormalize(20),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: tvNormalize(12),
  },
  infoText: {
    fontSize: tvNormalize(16),
    color: '#CCCCCC',
    marginBottom: tvNormalize(4),
  },
  instructions: {
    fontSize: tvNormalize(18),
    color: '#888888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default SettingsScreen;
