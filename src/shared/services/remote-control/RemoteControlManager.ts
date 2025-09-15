import { SupportedKeys } from './SupportedKeys';
import { RemoteControlManagerInterface } from './RemoteControlManager.interface';
import CustomEventEmitter from './CustomEventEmitter';
import KeyEvent from 'react-native-keyevent';

const LONG_PRESS_DURATION = 500;

class RemoteControlManager implements RemoteControlManagerInterface {
  private eventEmitter = new CustomEventEmitter<{ keyDown: SupportedKeys }>();
  private isEnterKeyDown = false;
  private longEnterTimeout: number | null = null;
  private keyEventSubscription: any = null;

  constructor() {
    this.initialize();
  }

  private initialize = () => {
    console.log('initialize');
    // Initialize KeyEvent listener for React Native
    this.keyEventSubscription = KeyEvent.onKeyDownListener((keyEvent: { keyCode: number }) => {
      console.log('keyEvent', keyEvent);
      this.handleKeyDown(keyEvent);
    });

    // Also listen for key up events for long press detection
    KeyEvent.onKeyUpListener((keyEvent: { keyCode: number }) => {
      this.handleKeyUp(keyEvent);
    });
  };

  private handleLongEnter = () => {
    this.longEnterTimeout = setTimeout(() => {
      this.eventEmitter.emit('keyDown', SupportedKeys.LongEnter);
      this.longEnterTimeout = null;
    }, LONG_PRESS_DURATION);
  };

  private handleKeyDown = (keyEvent: { keyCode: number }) => {
    // Map React Native TV key codes to SupportedKeys
    const mappedKey = this.mapKeyCodeToSupportedKey(keyEvent.keyCode);

    if (!mappedKey) {
      return;
    }

    if (mappedKey === SupportedKeys.Enter) {
      if (!this.isEnterKeyDown) {
        this.isEnterKeyDown = true;
        this.handleLongEnter();
      }
      return;
    }

    this.eventEmitter.emit('keyDown', mappedKey);
  };

  private handleKeyUp = (keyEvent: { keyCode: number }) => {
    const mappedKey = this.mapKeyCodeToSupportedKey(keyEvent.keyCode);

    if (!mappedKey) {
      return;
    }

    if (mappedKey === SupportedKeys.Enter) {
      this.isEnterKeyDown = false;
      if (this.longEnterTimeout) {
        clearTimeout(this.longEnterTimeout);
        this.longEnterTimeout = null;
        this.eventEmitter.emit('keyDown', mappedKey);
      }
    }
  };

  private mapKeyCodeToSupportedKey = (keyCode: number): SupportedKeys | null => {
    const mapping: { [keyCode: number]: SupportedKeys } = {
      22: SupportedKeys.Right,   // KEYCODE_DPAD_RIGHT
      21: SupportedKeys.Left,    // KEYCODE_DPAD_LEFT
      19: SupportedKeys.Up,      // KEYCODE_DPAD_UP
      20: SupportedKeys.Down,    // KEYCODE_DPAD_DOWN
      66: SupportedKeys.Enter,   // KEYCODE_ENTER
      4: SupportedKeys.Back,     // KEYCODE_BACK
    };

    return mapping[keyCode] || null;
  };

  addKeydownListener = (listener: (event: SupportedKeys) => boolean): (event: SupportedKeys) => boolean => {
    console.log('addKeydownListener');
    this.eventEmitter.on('keyDown', listener);
    return listener;
  };

  removeKeydownListener = (listener: (event: SupportedKeys) => boolean) => {
    console.log('removeKeydownListener');
    this.eventEmitter.off('keyDown', listener);
  };

  emitKeyDown = (key: SupportedKeys) => {
    console.log('emitKeyDown', key);
    this.eventEmitter.emit('keyDown', key);
  };

  // Cleanup method for React Native
  cleanup = () => {
    if (this.keyEventSubscription) {
      KeyEvent.removeKeyDownListener();
      KeyEvent.removeKeyUpListener();
    }
    if (this.longEnterTimeout) {
      clearTimeout(this.longEnterTimeout);
      this.longEnterTimeout = null;
    }
  };
}

export default new RemoteControlManager();
