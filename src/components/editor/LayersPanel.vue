<template>
  <div class="layers-panel">
    <h3>图层</h3>
    <div class="layer-list">
      <div 
        v-for="element in reversedElements" 
        :key="element.id"
        class="layer-item"
        :class="{ selected: element.id === selectedElementId }"
        @click="store.selectElement(element.id)"
      >
        <span class="layer-icon">{{ getIcon(element.type) }}</span>
        <span class="layer-name">{{ getName(element) }}</span>
        <div class="layer-actions">
          <button @click.stop="store.moveElement(element.id, 'up')" title="上移">↑</button>
          <button @click.stop="store.moveElement(element.id, 'down')" title="下移">↓</button>
          <button @click.stop="toggleVisible(element)" title="显隐">{{ element.visible ? '👁️' : '🚫' }}</button>
          <button @click.stop="deleteItem(element.id)" title="删除">×</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useEditorStore } from '../../stores/editor'
import type { EditorElement, TextElement } from '../../types'

const store = useEditorStore()

const reversedElements = computed(() => {
  const elements = store.currentPage?.elements || []
  return [...elements].reverse()
})

const selectedElementId = computed(() => store.selectedElementId)

function getIcon(type: string) {
  const icons: Record<string, string> = {
    image: '🖼️',
    text: '📝',
    rect: '⬜',
    circle: '⭕',
    video: '🎬'
  }
  return icons[type] || '📄'
}

function getName(element: EditorElement): string {
  if (element.type === 'text') {
    const text = (element as TextElement).content
    return text.length > 10 ? text.substring(0, 10) + '...' : text || '文字'
  }
  return element.type
}

function toggleVisible(element: EditorElement) {
  store.saveHistory()
  store.updateElement(element.id, { visible: !element.visible })
}

function deleteItem(id: string) {
  store.saveHistory()
  store.deleteElement(id)
}
</script>

<style scoped>
.layers-panel {
  width: 200px;
  background: #fff;
  border-left: 1px solid #ddd;
  border-top: 1px solid #ddd;
  padding: 16px;
}

.layers-panel h3 {
  margin-bottom: 16px;
  font-size: 14px;
  color: #333;
}

.layer-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.layer-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #f5f5f5;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.layer-item:hover {
  background: #e8e8e8;
}

.layer-item.selected {
  background: #d9ecff;
  border: 1px solid #409eff;
}

.layer-icon {
  font-size: 14px;
}

.layer-name {
  flex: 1;
  font-size: 12px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.layer-actions {
  display: flex;
  gap: 4px;
}

.layer-actions button {
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  border-radius: 2px;
}

.layer-actions button:hover {
  background: #ddd;
}
</style>
