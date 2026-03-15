<template>
  <div class="page-panel">
    <h3>页面</h3>
    <div class="page-list">
      <div 
        v-for="(page, index) in program.pages" 
        :key="page.id"
        class="page-item"
        :class="{ selected: index === selectedPageIndex }"
        @click="store.selectPage(index)"
      >
        <span class="page-index">{{ index + 1 }}</span>
        <div class="page-info">
          <input 
            type="text" 
            :value="page.name" 
            @input="updatePageName(index, ($event.target as HTMLInputElement).value)"
            @click.stop
          />
          <span class="page-size">{{ page.width }} × {{ page.height }}</span>
        </div>
        <div class="page-actions">
          <button @click.stop="store.copyPage(index)" title="复制">📋</button>
          <button @click.stop="deleteItem(index)" title="删除" :disabled="program.pages.length <= 1">🗑️</button>
        </div>
      </div>
    </div>
    <button class="add-page-btn" @click="addPage">+ 添加页面</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useEditorStore } from '../../stores/editor'

const store = useEditorStore()

const program = computed(() => store.program)
const selectedPageIndex = computed(() => store.selectedPageIndex)

function updatePageName(index: number, name: string) {
  store.updatePage(index, { name })
}

function addPage() {
  store.saveHistory()
  store.addPage()
}

function deleteItem(index: number) {
  store.saveHistory()
  store.deletePage(index)
}
</script>

<style scoped>
.page-panel {
  width: 240px;
  background: #fff;
  border-bottom: 1px solid #ddd;
  padding: 16px;
}

.page-panel h3 {
  margin-bottom: 12px;
  font-size: 14px;
  color: #333;
}

.page-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 200px;
  overflow-y: auto;
}

.page-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #f5f5f5;
  border-radius: 4px;
  cursor: pointer;
}

.page-item.selected {
  background: #d9ecff;
  border: 1px solid #409eff;
}

.page-index {
  width: 24px;
  height: 24px;
  background: #409eff;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}

.page-info {
  flex: 1;
  min-width: 0;
}

.page-info input {
  width: 100%;
  border: none;
  background: transparent;
  font-size: 13px;
  color: #333;
  padding: 0;
}

.page-info .page-size {
  font-size: 11px;
  color: #999;
}

.page-actions {
  display: flex;
  gap: 4px;
}

.page-actions button {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  border-radius: 2px;
}

.page-actions button:hover:not(:disabled) {
  background: #ddd;
}

.page-actions button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.add-page-btn {
  width: 100%;
  margin-top: 12px;
  padding: 8px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.add-page-btn:hover {
  background: #66b1ff;
}
</style>
