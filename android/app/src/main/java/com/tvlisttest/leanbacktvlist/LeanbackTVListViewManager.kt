package com.tvlisttest.leanbacktvlist

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.common.MapBuilder
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp

class LeanbackTVListViewManager(
    private val reactContext: ReactApplicationContext
) : SimpleViewManager<LeanbackTVListView>() {
    
    override fun getName() = REACT_CLASS

    override fun createViewInstance(context: ThemedReactContext): LeanbackTVListView {
        return LeanbackTVListView(context, reactContext)
    }

    @ReactProp(name = "data")
    fun setData(view: LeanbackTVListView, data: ReadableArray?) {
        view.setData(data)
    }

    override fun getExportedCustomDirectEventTypeConstants(): Map<String, Any>? {
        return MapBuilder.of(
            "onItemClick", MapBuilder.of("registrationName", "onItemClick"),
            "onItemFocus", MapBuilder.of("registrationName", "onItemFocus")
        )
    }

    companion object {
        const val REACT_CLASS = "LeanbackTVList"
    }
}
