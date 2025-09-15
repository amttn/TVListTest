import { SupportedKeys } from './SupportedKeys';

export interface RemoteControlManagerInterface {
  addKeydownListener: (listener: (event: SupportedKeys) => boolean) => (event: SupportedKeys) => boolean;
  removeKeydownListener: (listener: (event: SupportedKeys) => boolean) => void;
  emitKeyDown: (key: SupportedKeys) => void;
}
