package com.tvlisttest.leanbacktvlist

import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.TurboReactPackage
import com.facebook.react.uimanager.ViewManager
import com.facebook.react.module.model.ReactModuleInfo

class LeanbackTVListPackage : TurboReactPackage() {
    override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? {
        return null
    }

    override fun getReactModuleInfoProvider(): ReactModuleInfoProvider {
        return ReactModuleInfoProvider {
            mapOf(
                LeanbackTVListViewManager.REACT_CLASS to ReactModuleInfo(
                    LeanbackTVListViewManager.REACT_CLASS,
                    "LeanbackTVListViewManager",
                    false, // canOverrideExistingModule
                    false, // needsEagerInit
                    true, // hasConstants
                    false, // isCxxModule
                    true // isTurboModule
                )
            )
        }
    }

    override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
        return listOf(LeanbackTVListViewManager(reactContext))
    }
}
