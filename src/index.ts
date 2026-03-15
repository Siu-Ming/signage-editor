import type { App } from 'vue'
import EditorCanvas from './components/editor/EditorCanvas.vue'
import EditorToolbar from './components/editor/EditorToolbar.vue'
import ComponentPanel from './components/editor/ComponentPanel.vue'
import PropertiesPanel from './components/editor/PropertiesPanel.vue'
import LayersPanel from './components/editor/LayersPanel.vue'
import PagePanel from './components/editor/PagePanel.vue'
import { useEditorStore } from './stores/editor'
import type { Program, Page, EditorElement, ElementType } from './types'

export {
  EditorCanvas,
  EditorToolbar,
  ComponentPanel,
  PropertiesPanel,
  LayersPanel,
  PagePanel,
  useEditorStore
}

export type { Program, Page, EditorElement, ElementType }

export default {
  install(app: App) {
    app.component('EditorCanvas', EditorCanvas)
    app.component('EditorToolbar', EditorToolbar)
    app.component('ComponentPanel', ComponentPanel)
    app.component('PropertiesPanel', PropertiesPanel)
    app.component('LayersPanel', LayersPanel)
    app.component('PagePanel', PagePanel)
  }
}
