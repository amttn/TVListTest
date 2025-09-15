import type {TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
    setDebounceTimeInMs(debounceTimeInMs: number): void;
    setUpDownDebounceTimeInMs(upDownDebounceTimeInMs: number): void;
    setLeftRightDebounceTimeInMs(leftRightDebounceTimeInMs: number): void;
    removeDebounce(): void;
    removeUpDownDebounce(): void;
    removeLeftRightDebounce(): void;
  }
  
  export default TurboModuleRegistry.getEnforcing<Spec>(
    'NativeKeyPressDebouncer',
  );
