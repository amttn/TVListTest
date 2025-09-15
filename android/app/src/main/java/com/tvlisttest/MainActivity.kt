package com.tvlisttest

import android.os.Bundle
import android.view.KeyEvent
import com.tvlisttest.keyPressDebouncer.KeyPressDebounce
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.github.kevinejohn.keyevent.KeyEventModule

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "TVListTest"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(null)
  }

  override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
    val upDownDebounceTimeInMs = KeyPressDebounce.getUpDownDebounceTimeInMs()
    val leftRightDebounceTimeInMs = KeyPressDebounce.getLeftRightDebounceTimeInMs()

    val keyDownTime = event?.downTime ?: 0
    val currentEventTime = event?.eventTime ?: 0
    val lastKeyEventTime = KeyPressDebounce.getLastKeyEventTime()
    val keyDownDuration: Long = currentEventTime - lastKeyEventTime

    if (
        upDownDebounceTimeInMs > 0 &&
            (keyCode == KeyEvent.KEYCODE_DPAD_UP || keyCode == KeyEvent.KEYCODE_DPAD_DOWN)
    ) {
        if (keyDownDuration > upDownDebounceTimeInMs) {
            KeyPressDebounce.setLastKeyEventTime(currentEventTime)
            KeyEventModule.getInstance().onKeyDownEvent(keyCode, event)
            return super.onKeyDown(keyCode, event)
        } else {
            return true
        }
    }

    if (
        leftRightDebounceTimeInMs > 0 &&
            (keyCode == KeyEvent.KEYCODE_DPAD_LEFT || keyCode == KeyEvent.KEYCODE_DPAD_RIGHT)
    ) {
        if (keyDownDuration > leftRightDebounceTimeInMs) {
            KeyPressDebounce.setLastKeyEventTime(currentEventTime)
            KeyEventModule.getInstance().onKeyDownEvent(keyCode, event)
            return super.onKeyDown(keyCode, event)
        } else {
            return true
        }
    }

    return super.onKeyDown(keyCode, event)
  }

  override fun onKeyUp(keyCode: Int, event: KeyEvent?): Boolean {
    return super.onKeyUp(keyCode, event)
  }

  override fun onKeyMultiple(keyCode: Int, repeatCount: Int, event: KeyEvent?): Boolean {
    return super.onKeyMultiple(keyCode, repeatCount, event)
  }
}
