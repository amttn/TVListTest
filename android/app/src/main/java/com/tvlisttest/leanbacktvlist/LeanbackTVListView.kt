package com.tvlisttest.leanbacktvlist

import android.content.Context
import android.graphics.Color
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import android.widget.LinearLayout
import androidx.cardview.widget.CardView
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.bumptech.glide.Glide
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.uimanager.events.RCTEventEmitter

data class LeanbackItem(
    val id: String,
    val title: String,
    val subtitle: String?,
    val imageUrl: String
)

data class LeanbackRail(
    val id: String,
    val title: String,
    val items: List<LeanbackItem>
)

class LeanbackTVListView(
    context: Context,
    private val reactContext: ReactApplicationContext
) : RecyclerView(context) {
    
    private var data: List<LeanbackRail> = emptyList()
    private val railsAdapter = RailsAdapter()

    init {
        layoutManager = LinearLayoutManager(context, LinearLayoutManager.VERTICAL, false)
        adapter = railsAdapter
        setBackgroundColor(Color.parseColor("#121212"))
        clipToPadding = false
        setPadding(0, 16, 0, 16)
    }

    fun setData(dataArray: ReadableArray?) {
        if (dataArray == null) {
            data = emptyList()
            updateAdapter()
            return
        }

        val newData = mutableListOf<LeanbackRail>()
        for (i in 0 until dataArray.size()) {
            val railMap = dataArray.getMap(i)
            if (railMap != null) {
                val items = mutableListOf<LeanbackItem>()
                val itemsArray = railMap.getArray("items")
                
                if (itemsArray != null) {
                    for (j in 0 until itemsArray.size()) {
                        val itemMap = itemsArray.getMap(j)
                        if (itemMap != null) {
                            items.add(
                                LeanbackItem(
                                    id = itemMap.getString("id") ?: "",
                                    title = itemMap.getString("title") ?: "",
                                    subtitle = itemMap.getString("subtitle"),
                                    imageUrl = itemMap.getString("imageUrl") ?: ""
                                )
                            )
                        }
                    }
                }

                newData.add(
                    LeanbackRail(
                        id = railMap.getString("id") ?: "",
                        title = railMap.getString("title") ?: "",
                        items = items
                    )
                )
            }
        }
        data = newData
        updateAdapter()
    }

    private fun updateAdapter() {
        railsAdapter.updateData(data)
    }

    private fun sendItemClickEvent(railIndex: Int, itemIndex: Int, itemId: String, railTitle: String) {
        val event = Arguments.createMap().apply {
            putInt("railIndex", railIndex)
            putInt("itemIndex", itemIndex)
            putString("itemId", itemId)
            putString("railTitle", railTitle)
        }
        reactContext.getJSModule(RCTEventEmitter::class.java)
            .receiveEvent(id, "onItemClick", event)
    }

    private fun sendItemFocusEvent(railIndex: Int, itemIndex: Int, itemId: String, railTitle: String) {
        val event = Arguments.createMap().apply {
            putInt("railIndex", railIndex)
            putInt("itemIndex", itemIndex)
            putString("itemId", itemId)
            putString("railTitle", railTitle)
        }
        reactContext.getJSModule(RCTEventEmitter::class.java)
            .receiveEvent(id, "onItemFocus", event)
    }

    inner class RailsAdapter : RecyclerView.Adapter<RailsAdapter.RailViewHolder>() {
        private var rails: List<LeanbackRail> = emptyList()

        fun updateData(newData: List<LeanbackRail>) {
            rails = newData
            notifyDataSetChanged()
        }

        override fun getItemCount(): Int = rails.size

        override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RailViewHolder {
            val railLayout = LinearLayout(parent.context).apply {
                orientation = LinearLayout.VERTICAL
                layoutParams = ViewGroup.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                )
                setPadding(16, 8, 16, 16)
            }

            // Rail title
            val titleView = TextView(parent.context).apply {
                textSize = 20f
                setTextColor(Color.WHITE)
                layoutParams = ViewGroup.MarginLayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                ).apply {
                    setMargins(0, 0, 0, 12)
                }
            }

            // Items RecyclerView
            val itemsRecyclerView = RecyclerView(parent.context).apply {
                layoutManager = LinearLayoutManager(parent.context, LinearLayoutManager.HORIZONTAL, false)
                layoutParams = ViewGroup.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                )
            }

            railLayout.addView(titleView)
            railLayout.addView(itemsRecyclerView)

            return RailViewHolder(railLayout, titleView, itemsRecyclerView)
        }

        override fun onBindViewHolder(holder: RailViewHolder, position: Int) {
            val rail = rails[position]
            holder.titleView.text = rail.title
            
            val itemsAdapter = ItemsAdapter(rail, position)
            holder.itemsRecyclerView.adapter = itemsAdapter
        }

        inner class RailViewHolder(
            itemView: View,
            val titleView: TextView,
            val itemsRecyclerView: RecyclerView
        ) : RecyclerView.ViewHolder(itemView)
    }

    inner class ItemsAdapter(
        private val rail: LeanbackRail,
        private val railIndex: Int
    ) : RecyclerView.Adapter<ItemsAdapter.ItemViewHolder>() {

        override fun getItemCount(): Int = rail.items.size

        override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ItemViewHolder {
            val cardView = CardView(parent.context).apply {
                layoutParams = ViewGroup.MarginLayoutParams(200, 112).apply {
                    setMargins(0, 0, 12, 0)
                }
                radius = 8f
                cardElevation = 4f
                setCardBackgroundColor(Color.parseColor("#2A2A2A"))
                isFocusable = true
                isFocusableInTouchMode = true
            }

            val imageView = ImageView(parent.context).apply {
                layoutParams = ViewGroup.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                )
                scaleType = ImageView.ScaleType.CENTER_CROP
            }

            cardView.addView(imageView)
            return ItemViewHolder(cardView, imageView)
        }

        override fun onBindViewHolder(holder: ItemViewHolder, position: Int) {
            val item = rail.items[position]

            // Load image with Glide
            Glide.with(context)
                .load(item.imageUrl)
                .centerCrop()
                .into(holder.imageView)

            holder.cardView.setOnClickListener {
                sendItemClickEvent(railIndex, position, item.id, rail.title)
            }

            holder.cardView.setOnFocusChangeListener { _, hasFocus ->
                if (hasFocus) {
                    holder.cardView.animate()
                        .scaleX(1.05f)
                        .scaleY(1.05f)
                        .setDuration(200)
                        .start()

                    sendItemFocusEvent(railIndex, position, item.id, rail.title)
                } else {
                    holder.cardView.animate()
                        .scaleX(1f)
                        .scaleY(1f)
                        .setDuration(200)
                        .start()
                }
            }
        }

        inner class ItemViewHolder(
            val cardView: CardView,
            val imageView: ImageView
        ) : RecyclerView.ViewHolder(cardView)
    }
}
