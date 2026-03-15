<template>
  <div class="signage-editor">
    <EditorToolbar />
    <div class="editor-main" ref="editorMainRef">
      <div class="left-panel">
        <el-tabs v-model="activeTab" class="editor-tabs" stretch>
          <el-tab-pane label="页面" name="pages">
            <PagePanel />
          </el-tab-pane>
          <el-tab-pane label="组件库" name="components">
            <ComponentPanel />
          </el-tab-pane>
        </el-tabs>
      </div>
      <EditorCanvas :container-width="containerWidth" :container-height="containerHeight" />
      <div class="right-panel">
        <PropertiesPanel />
        <LayersPanel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { EditorCanvas, EditorToolbar, ComponentPanel, PropertiesPanel, LayersPanel, PagePanel } from './components/editor'

const activeTab = ref('pages')
const editorMainRef = ref<HTMLElement>()
const containerWidth = ref(0)
const containerHeight = ref(0)

function updateContainerSize() {
  if (editorMainRef.value) {
    containerWidth.value = editorMainRef.value.clientWidth
    containerHeight.value = editorMainRef.value.clientHeight
  }
}

onMounted(() => {
  updateContainerSize()
  window.addEventListener('resize', updateContainerSize)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateContainerSize)
})
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }

.signage-editor {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.editor-main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.left-panel {
  width: 200px;
  background: #fff;
  border-right: 1px solid #ddd;
}

.editor-tabs {
  height: 100%;
}

.editor-tabs .el-tabs__content {
  height: calc(100% - 55px);
  overflow-y: auto;
}

.editor-tabs .el-tab-pane {
  height: 100%;
}

.right-panel {
  display: flex;
  flex-direction: column;
}
</style>
