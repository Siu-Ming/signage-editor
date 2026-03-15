<template>
  <div class="editor-toolbar">
    <div class="toolbar-left">
      <input 
        type="text" 
        class="program-name"
        :value="program.name"
        @input="store.setProgramName(($event.target as HTMLInputElement).value)"
        placeholder="节目名称"
      />
    </div>
    
    <div class="toolbar-center">
      <button @click="store.undo()" :disabled="history.past.length === 0" title="撤销">↩️ 撤销</button>
      <button @click="store.redo()" :disabled="history.future.length === 0" title="重做">↪️ 重做</button>
    </div>
    
    <div class="toolbar-right">
      <div class="resolution-selector">
        <label>分辨率:</label>
        <select :value="selectedPageIndex" @change="handleResolutionChange">
          <option v-for="preset in resolutions" :key="preset.label" :value="preset.value">
            {{ preset.label }} ({{ preset.width }}×{{ preset.height }})
          </option>
          <option value="-1">自定义</option>
        </select>
      </div>
      <button @click="handleExport">📤 导出</button>
      <button @click="handleImport">📥 导入</button>
      <input ref="fileInput" type="file" accept=".json" style="display: none" @change="handleFileSelect" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEditorStore } from '../../stores/editor'

const store = useEditorStore()
const fileInput = ref<HTMLInputElement>()

const program = computed(() => store.program)
const selectedPageIndex = computed(() => store.selectedPageIndex)
const history = computed(() => store.history)

const resolutions = [
  { label: '1920×1080', width: 1920, height: 1080, value: 0 },
  { label: '3840×2160', width: 3840, height: 2160, value: 1 },
  { label: '1366×768', width: 1366, height: 768, value: 2 },
  { label: '1280×720', width: 1280, height: 720, value: 3 }
]

function handleResolutionChange(e: Event) {
  const value = parseInt((e.target as HTMLSelectElement).value)
  if (value === -1) {
    const width = prompt('请输入宽度:', '1920')
    const height = prompt('请输入高度:', '1080')
    if (width && height) {
      store.saveHistory()
      store.updatePage(store.selectedPageIndex, {
        width: parseInt(width),
        height: parseInt(height)
      })
    }
  } else {
    const preset = resolutions[value]
    if (preset) {
      store.saveHistory()
      store.updatePage(store.selectedPageIndex, {
        width: preset.width,
        height: preset.height
      })
    }
  }
}

function handleExport() {
  const json = store.exportJSON()
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${store.program.name}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function handleImport() {
  fileInput.value?.click()
}

function handleFileSelect(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const json = e.target?.result as string
      store.importJSON(json)
    }
    reader.readAsText(file)
  }
}
</script>

<style scoped>
.editor-toolbar {
  height: 50px;
  background: #fff;
  border-bottom: 1px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.toolbar-left,
.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.program-name {
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
}

button {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

button:hover:not(:disabled) {
  background: #f5f5f5;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.resolution-selector {
  display: flex;
  align-items: center;
  gap: 8px;
}

.resolution-selector label {
  font-size: 13px;
  color: #666;
}

.resolution-selector select {
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;
}
</style>
