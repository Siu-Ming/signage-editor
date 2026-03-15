<template>
  <div class="signage-editor">
    <EditorToolbar />
    <PagePanel />
    <div class="editor-main">
      <ComponentPanel />
      <EditorCanvas />
      <div class="right-panel">
        <PropertiesPanel />
        <LayersPanel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { EditorCanvas, EditorToolbar, ComponentPanel, PropertiesPanel, LayersPanel, PagePanel } from './components/editor'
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

.right-panel {
  display: flex;
  flex-direction: column;
}
</style>
