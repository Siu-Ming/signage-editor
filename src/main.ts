import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import DraggableResizableVue from 'draggable-resizable-vue3'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.use(ElementPlus)
app.component('draggable-resizable-vue', DraggableResizableVue)
app.mount('#app')
