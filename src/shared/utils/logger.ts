// __DEV__ is a global variable in React Native

/**
 * Logger utility that only logs when the app is in development mode
 * Uses React Native's __DEV__ global to determine environment
 */
class Logger {
  /**
   * Log info level messages
   */
  static info(...args: any[]): void {
    if (__DEV__) {
      console.log('[INFO]', ...args);
    }
  }

  /**
   * Log debug level messages
   */
  static debug(...args: any[]): void {
    if (__DEV__) {
      console.debug('[DEBUG]', ...args);
    }
  }

  /**
   * Log warning level messages
   */
  static warn(...args: any[]): void {
    if (__DEV__) {
      console.warn('[WARN]', ...args);
    }
  }

  /**
   * Log error level messages
   */
  static error(...args: any[]): void {
    if (__DEV__) {
      console.error('[ERROR]', ...args);
    }
  }

}

export default Logger;
