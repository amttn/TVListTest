package com.tvlisttest.keyPressDebouncer

import com.facebook.react.ReactActivity
import android.view.KeyEvent

object KeyPressDebounce {
    private var upDownDebounceTimeInMs = 0
    private var leftRightDebounceTimeInMs = 0

    private var lastKeyEventTime = 0L

    fun setDebounceTimeInMs(debounceTimeInMs: Double) {
        setUpDownDebounceTimeInMs(debounceTimeInMs)
        setLeftRightDebounceTimeInMs(debounceTimeInMs)
    }

    fun setUpDownDebounceTimeInMs(upDownDebounceTimeInMs: Double) {
        this.upDownDebounceTimeInMs = upDownDebounceTimeInMs.toInt()
    }

    fun setLeftRightDebounceTimeInMs(leftRightDebounceTimeInMs: Double) {
        this.leftRightDebounceTimeInMs = leftRightDebounceTimeInMs.toInt()
    }

    fun setLastKeyEventTime(lastKeyEventTime: Long) {
        this.lastKeyEventTime = lastKeyEventTime
    }

    fun removeDebounce() {
        removeUpDownDebounce()
        removeLeftRightDebounce()
    }

    fun removeUpDownDebounce() {
        setUpDownDebounceTimeInMs(0.0)
    }

    fun removeLeftRightDebounce() {
        setLeftRightDebounceTimeInMs(0.0)
    }

    fun getUpDownDebounceTimeInMs() = upDownDebounceTimeInMs

    fun getLeftRightDebounceTimeInMs() = leftRightDebounceTimeInMs

    fun getLastKeyEventTime() = lastKeyEventTime
}
