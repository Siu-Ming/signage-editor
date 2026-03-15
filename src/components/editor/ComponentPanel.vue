<template>
  <div class="component-panel">
    <h3>组件库</h3>
    <div class="component-list">
      <div 
        v-for="item in components" 
        :key="item.type"
        class="component-item"
        draggable="true"
        @dragstart="handleDragStart($event, item.type)"
      >
        <span class="component-icon">{{ item.icon }}</span>
        <span class="component-name">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ElementType } from '../../types'

const components = [
  { type: 'image', name: '图片', icon: '🖼️' },
  { type: 'text', name: '文字', icon: '📝' },
  { type: 'rect', name: '矩形', icon: '⬜' },
  { type: 'circle', name: '圆形', icon: '⭕' },
  { type: 'video', name: '视频', icon: '🎬' }
]

function handleDragStart(e: DragEvent, type: ElementType) {
  e.dataTransfer?.setData('elementType', type)
}
</script>

<style scoped>
.component-panel {
  width: 200px;
  background: #fff;
  border-right: 1px solid #ddd;
  padding: 16px;
}

.component-panel h3 {
  margin-bottom: 16px;
  font-size: 14px;
  color: #333;
}

.component-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.component-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
  cursor: grab;
  transition: background 0.2s;
}

.component-item:hover {
  background: #e8e8e8;
}

.component-item:active {
  cursor: grabbing;
}

.component-icon {
  font-size: 18px;
}

.component-name {
  font-size: 13px;
  color: #333;
}
</style>
