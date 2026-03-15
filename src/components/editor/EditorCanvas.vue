<template>
  <div class="editor-canvas-wrapper" ref="wrapperRef">
    <div 
      class="editor-canvas"
      :style="canvasStyle"
      @mousedown.self="handleCanvasClick"
      @dragover="handleDragOver"
      @drop="handleDrop"
    >
      <div class="canvas-background" :style="backgroundStyle"></div>
      
      <draggable-resizable-vue
        v-for="element in currentPage?.elements"
        :key="element.id"
        v-model:x="element.x"
        v-model:y="element.y"
        v-model:w="element.width"
        v-model:h="element.height"
        :parent="true"
        :min-w="20"
        :min-h="20"
        :active="selectedElementId === element.id"
        @activated="selectElement(element.id)"
        @deactivated="deselectElement"
        @drag-end="(x: number, y: number) => onDragEnd(element.id, x, y)"
        @resize-end="(x: number, y: number, w: number, h: number) => onResizeEnd(element.id, x, y, w, h)"
      >
        <div 
          class="canvas-element"
          :class="{ selected: element.id === selectedElementId, hidden: !element.visible }"
          :style="getElementStyle(element)"
        >
          <img v-if="element.type === 'image'" :src="(element as any).src" :style="{ borderRadius: (element as any).borderRadius / actualScale + 'px' }" draggable="false" />
          
          <div v-else-if="element.type === 'text'" class="text-content" :style="getTextStyle(element as any)">
            {{ (element as any).content }}
          </div>
          
          <div v-else-if="element.type === 'rect'" class="rect-content" :style="getRectStyle(element as any)"></div>
          
          <div v-else-if="element.type === 'circle'" class="circle-content" :style="getCircleStyle(element as any)"></div>
          
          <video v-else-if="element.type === 'video'" :src="(element as any).src" :autoplay="(element as any).autoplay" :loop="(element as any).loop" :muted="(element as any).muted" draggable="false" />
        </div>
      </draggable-resizable-vue>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import DraggableResizableVue from 'draggable-resizable-vue3'
import { useEditorStore } from '../../stores/editor'
import type { EditorElement, TextElement, RectElement, CircleElement, VideoElement, ImageElement, ElementType } from '../../types'
import { generateId } from '../../utils/uuid'

const props = defineProps<{
  containerWidth: number
  containerHeight: number
}>()

const store = useEditorStore()
const wrapperRef = ref<HTMLElement>()

const currentPage = computed(() => store.currentPage)
const selectedElementId = computed(() => store.selectedElementId)

// 边距
const padding = 40

// 画布显示尺寸 = 父容器尺寸 - 边距
const canvasWidth = computed(() => Math.max(100, props.containerWidth - padding * 2))
const canvasHeight = computed(() => Math.max(100, props.containerHeight - padding * 2))

const canvasStyle = computed(() => {
  return {
    width: canvasWidth.value + 'px',
    height: canvasHeight.value + 'px'
  }
})

// 缩放比例：逻辑分辨率 / 显示尺寸
const actualScale = computed(() => {
  if (!currentPage.value || !canvasWidth.value) return 1
  return currentPage.value.width / canvasWidth.value
})

const backgroundStyle = computed(() => {
  if (!currentPage.value) return {}
  return {
    background: currentPage.value.background
  }
})

function getElementStyle(element: EditorElement) {
  const s = actualScale.value
  return {
    width: '100%',
    height: '100%',
    zIndex: element.zIndex,
    opacity: element.opacity,
    transform: `rotate(${element.rotation}deg)`
  }
}

function getTextStyle(element: TextElement) {
  const s = actualScale.value
  return {
    fontFamily: element.fontFamily,
    fontSize: (element.fontSize / s) + 'px',
    fontWeight: element.fontWeight,
    color: element.color,
    textAlign: element.textAlign,
    lineHeight: element.lineHeight,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: element.textAlign === 'left' ? 'flex-start' : element.textAlign === 'right' ? 'flex-end' : 'center'
  }
}

function getRectStyle(element: RectElement) {
  const s = actualScale.value
  return {
    background: element.fill,
    border: element.border,
    borderRadius: (element.borderRadius / s) + 'px',
    width: '100%',
    height: '100%'
  }
}

function getCircleStyle(element: CircleElement) {
  return {
    background: element.fill,
    border: element.border,
    borderRadius: '50%',
    width: '100%',
    height: '100%'
  }
}

function handleCanvasClick() {
  store.selectElement(null)
}

function selectElement(id: string) {
  store.selectElement(id)
}

function deselectElement() {
  // 不取消选中，保留当前选中状态
}

function handleElementClick(e: MouseEvent, element: EditorElement) {
  store.selectElement(element.id)
}

function onDragEnd(id: string, x: number, y: number) {
  store.updateElement(id, {
    x: Math.round(x),
    y: Math.round(y)
  })
  store.saveHistory()
}

function onResizeEnd(id: string, x: number, y: number, w: number, h: number) {
  store.updateElement(id, {
    x: Math.round(x),
    y: Math.round(y),
    width: Math.round(w),
    height: Math.round(h)
  })
  store.saveHistory()
}

function handleDragOver(e: DragEvent) {
  e.preventDefault()
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  const type = e.dataTransfer?.getData('elementType') as ElementType
  if (!type || !currentPage.value || !wrapperRef.value || !canvasWidth.value) return
  
  const s = actualScale.value
  const rect = wrapperRef.value.getBoundingClientRect()
  const x = Math.max(0, Math.round((e.clientX - rect.left - padding) * s))
  const y = Math.max(0, Math.round((e.clientY - rect.top - padding) * s))
  
  const element = createDefaultElement(type, x, y)
  store.addElement(element)
  store.saveHistory()
}

function createDefaultElement(type: ElementType, x: number, y: number): EditorElement {
  const s = actualScale.value
  const defaultWidth = 200 * s
  const defaultHeight = 150 * s
  
  const base = {
    id: generateId(),
    x,
    y,
    zIndex: (currentPage.value?.elements.length || 0),
    visible: true,
    rotation: 0,
    opacity: 1
  }
  
  switch (type) {
    case 'image':
      return { ...base, type: 'image', src: '', width: defaultWidth, height: defaultWidth * 0.67, borderRadius: 0 } as ImageElement
    case 'text':
      return { ...base, type: 'text', content: '文字', width: defaultWidth, height: 50 * s, fontFamily: 'Arial', fontSize: 24 * s, fontWeight: 400, color: '#ffffff', textAlign: 'center', lineHeight: 1.5 } as TextElement
    case 'rect':
      return { ...base, type: 'rect', width: defaultWidth, height: defaultHeight, fill: '#409eff', border: 'none', borderRadius: 0 } as RectElement
    case 'circle':
      return { ...base, type: 'circle', width: defaultWidth, height: defaultWidth, fill: '#67c23a', border: 'none' } as CircleElement
    case 'video':
      return { ...base, type: 'video', src: '', width: defaultWidth * 1.5, height: defaultWidth, autoplay: true, loop: true, muted: true } as VideoElement
  }
}

watch(() => [props.containerWidth, props.containerHeight], () => {
  // 容器尺寸变化时，scale 会自动重新计算
})
</script>

<style scoped>
.editor-canvas-wrapper {
  flex: 1;
  overflow: auto;
  background: #2a2a2a;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.editor-canvas {
  position: relative;
  background: #000;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
}

.canvas-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.canvas-element {
  width: 100%;
  height: 100%;
  cursor: move;
  user-select: none;
}

.canvas-element.hidden {
  opacity: 0.3;
}

.text-content {
  overflow: hidden;
  word-break: break-all;
}

.rect-content, .circle-content, video {
  width: 100%;
  height: 100%;
}

img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

:deep(.draggable-resizable-vue) {
  touch-action: none;
  user-select: none;
}

:deep(.draggable-resizable-vue-active) {
  z-index: 100 !important;
}

:deep(.draggable-resizable-vue-handle) {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #409eff;
  border: 1px solid #fff;
  border-radius: 2px;
  z-index: 101;
}

:deep(.draggable-resizable-vue-handle-tl) { top: -5px; left: -5px; cursor: nw-resize; }
:deep(.draggable-resizable-vue-handle-tm) { top: -5px; left: 50%; transform: translateX(-50%); cursor: n-resize; }
:deep(.draggable-resizable-vue-handle-tr) { top: -5px; right: -5px; cursor: ne-resize; }
:deep(.draggable-resizable-vue-handle-ml) { top: 50%; left: -5px; transform: translateY(-50%); cursor: w-resize; }
:deep(.draggable-resizable-vue-handle-mr) { top: 50%; right: -5px; transform: translateY(-50%); cursor: e-resize; }
:deep(.draggable-resizable-vue-handle-bl) { bottom: -5px; left: -5px; cursor: sw-resize; }
:deep(.draggable-resizable-vue-handle-bm) { bottom: -5px; left: 50%; transform: translateX(-50%); cursor: s-resize; }
:deep(.draggable-resizable-vue-handle-br) { bottom: -5px; right: -5px; cursor: se-resize; }
</style>
