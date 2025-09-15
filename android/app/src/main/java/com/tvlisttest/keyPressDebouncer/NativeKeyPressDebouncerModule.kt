package com.tvlisttest.keyPressDebouncer

import com.tvlisttest.NativeKeyPressDebouncerSpec
import com.facebook.react.bridge.ReactApplicationContext

class NativeKeyPressDebouncerModule(reactContext: ReactApplicationContext) :
    NativeKeyPressDebouncerSpec(reactContext) {

    override fun getName() = NAME

    override fun setDebounceTimeInMs(debounceTimeInMs: Double) {
        KeyPressDebounce.setDebounceTimeInMs(debounceTimeInMs)
    }

    override fun setUpDownDebounceTimeInMs(upDownDebounceTimeInMs: Double) {
        KeyPressDebounce.setUpDownDebounceTimeInMs(upDownDebounceTimeInMs)
    }

    override fun setLeftRightDebounceTimeInMs(leftRightDebounceTimeInMs: Double) {
        KeyPressDebounce.setLeftRightDebounceTimeInMs(leftRightDebounceTimeInMs)
    }

    override fun removeDebounce() {
        KeyPressDebounce.removeDebounce()
    }

    override fun removeUpDownDebounce() {
        KeyPressDebounce.removeUpDownDebounce()
    }

    override fun removeLeftRightDebounce() {
        KeyPressDebounce.removeLeftRightDebounce()
    }

    companion object {
        const val NAME = "NativeKeyPressDebouncer"
    }
}
