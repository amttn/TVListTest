package com.tvlisttest

import android.view.KeyEvent
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  // Key debouncing properties
  private var lastKeyTime = 0L
  private val debounceDelayMs = 300L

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

  /**
   * Override onKeyDown to implement simple key debouncing with 300ms delay
   */
  override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
    val currentTime = System.currentTimeMillis()
    
    // If not enough time has passed since last key, ignore this one
    if (currentTime - lastKeyTime < debounceDelayMs) {
      return true // Consume the event without processing
    }
    
    // Update last key time and process the event
    lastKeyTime = currentTime
    return super.onKeyDown(keyCode, event)
  }
}
