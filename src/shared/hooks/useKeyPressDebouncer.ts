import { useEffect } from 'react';
import NativeKeyPressDebouncer from '../../native/specs/NativeKeyPressDebouncer';

interface KeyPressDebounceConfig {
  upDownDebounceTimeInMs?: number;
  leftRightDebounceTimeInMs?: number;
  debounceTimeInMs?: number;
}

export const useKeyPressDebouncer = (config: KeyPressDebounceConfig = {}) => {
  useEffect(() => {
    const {
      upDownDebounceTimeInMs,
      leftRightDebounceTimeInMs,
      debounceTimeInMs = 300, // Default 300ms like AstroGO
    } = config;

    // Set debounce times
    if (debounceTimeInMs && !upDownDebounceTimeInMs && !leftRightDebounceTimeInMs) {
      // Set both directions to same time
      NativeKeyPressDebouncer.setDebounceTimeInMs(debounceTimeInMs);
    } else {
      // Set individual directions
      if (upDownDebounceTimeInMs) {
        NativeKeyPressDebouncer.setUpDownDebounceTimeInMs(upDownDebounceTimeInMs);
      }
      if (leftRightDebounceTimeInMs) {
        NativeKeyPressDebouncer.setLeftRightDebounceTimeInMs(leftRightDebounceTimeInMs);
      }
    }

    // Cleanup: remove debounce when component unmounts
    return () => {
      NativeKeyPressDebouncer.removeDebounce();
    };
  }, [config.upDownDebounceTimeInMs, config.leftRightDebounceTimeInMs, config.debounceTimeInMs]);

  return {
    setDebounceTimeInMs: NativeKeyPressDebouncer.setDebounceTimeInMs,
    setUpDownDebounceTimeInMs: NativeKeyPressDebouncer.setUpDownDebounceTimeInMs,
    setLeftRightDebounceTimeInMs: NativeKeyPressDebouncer.setLeftRightDebounceTimeInMs,
    removeDebounce: NativeKeyPressDebouncer.removeDebounce,
    removeUpDownDebounce: NativeKeyPressDebouncer.removeUpDownDebounce,
    removeLeftRightDebounce: NativeKeyPressDebouncer.removeLeftRightDebounce,
  };
};

export default useKeyPressDebouncer;
