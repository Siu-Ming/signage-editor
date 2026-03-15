<template>
  <div class="editor-canvas-wrapper" ref="wrapperRef">
    <div 
      class="editor-canvas"
      :style="canvasStyle"
      @mousedown.self="handleCanvasClick"
      @mousemove="handleMouseMove"
      @mouseup="handleMouseUp"
      @mouseleave="handleMouseUp"
      @dragover="handleDragOver"
      @drop="handleDrop"
    >
      <div class="canvas-background" :style="backgroundStyle"></div>
      
      <div
        v-for="element in currentPage?.elements"
        :key="element.id"
        class="canvas-element"
        :class="{ selected: element.id === selectedElementId, hidden: !element.visible }"
        :style="getElementStyle(element)"
        @mousedown.stop="handleElementMouseDown($event, element)"
      >
        <img v-if="element.type === 'image'" :src="element.src" :style="{ borderRadius: (element as any).borderRadius + 'px' }" draggable="false" />
        
        <div v-else-if="element.type === 'text'" class="text-content" :style="getTextStyle(element as any)">
          {{ (element as any).content }}
        </div>
        
        <div v-else-if="element.type === 'rect'" class="rect-content" :style="getRectStyle(element as any)"></div>
        
        <div v-else-if="element.type === 'circle'" class="circle-content" :style="getCircleStyle(element as any)"></div>
        
        <video v-else-if="element.type === 'video'" :src="(element as any).src" :autoplay="(element as any).autoplay" :loop="(element as any).loop" :muted="(element as any).muted" draggable="false" />
        
        <template v-if="element.id === selectedElementId">
          <div class="selection-border"></div>
          <div class="resize-handle nw" @mousedown.stop="startResize($event, 'nw')"></div>
          <div class="resize-handle ne" @mousedown.stop="startResize($event, 'ne')"></div>
          <div class="resize-handle sw" @mousedown.stop="startResize($event, 'sw')"></div>
          <div class="resize-handle se" @mousedown.stop="startResize($event, 'se')"></div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useEditorStore } from '../../stores/editor'
import type { EditorElement, TextElement, RectElement, CircleElement, VideoElement, ImageElement, ElementType } from '../../types'
import { generateId } from '../../utils/uuid'

const store = useEditorStore()
const wrapperRef = ref<HTMLElement>()
const scale = ref(1)
const isDragging = ref(false)
const isResizing = ref(false)
const dragStart = ref({ x: 0, y: 0, elX: 0, elY: 0 })
const resizeHandle = ref('')
const resizeStart = ref({ x: 0, y: 0, width: 0, height: 0, elX: 0, elY: 0 })

const currentPage = computed(() => store.currentPage)
const selectedElementId = computed(() => store.selectedElementId)

const canvasStyle = computed(() => {
  if (!currentPage.value) return {}
  return {
    width: currentPage.value.width + 'px',
    height: currentPage.value.height + 'px',
    transform: `scale(${scale.value})`,
    transformOrigin: 'top left'
  }
})

const backgroundStyle = computed(() => {
  if (!currentPage.value) return {}
  return {
    background: currentPage.value.background
  }
})

function getElementStyle(element: EditorElement) {
  return {
    left: element.x + 'px',
    top: element.y + 'px',
    width: element.width + 'px',
    height: element.height + 'px',
    zIndex: element.zIndex,
    opacity: element.opacity,
    transform: `rotate(${element.rotation}deg)`
  }
}

function getTextStyle(element: TextElement) {
  return {
    fontFamily: element.fontFamily,
    fontSize: element.fontSize + 'px',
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
  return {
    background: element.fill,
    border: element.border,
    borderRadius: element.borderRadius + 'px',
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

function handleElementMouseDown(e: MouseEvent, element: EditorElement) {
  store.selectElement(element.id)
  isDragging.value = true
  dragStart.value = {
    x: e.clientX,
    y: e.clientY,
    elX: element.x,
    elY: element.y
  }
}

function handleMouseMove(e: MouseEvent) {
  if (isDragging.value && selectedElementId.value) {
    const dx = (e.clientX - dragStart.value.x) / scale.value
    const dy = (e.clientY - dragStart.value.y) / scale.value
    store.updateElement(selectedElementId.value, {
      x: Math.round(dragStart.value.elX + dx),
      y: Math.round(dragStart.value.elY + dy)
    })
  }
  
  if (isResizing.value && selectedElementId.value) {
    const dx = (e.clientX - resizeStart.value.x) / scale.value
    const dy = (e.clientY - resizeStart.value.y) / scale.value
    
    let newWidth = resizeStart.value.width
    let newHeight = resizeStart.value.height
    let newX = resizeStart.value.elX
    let newY = resizeStart.value.elY
    
    if (resizeHandle.value.includes('e')) newWidth += dx
    if (resizeHandle.value.includes('w')) {
      newWidth -= dx
      newX = resizeStart.value.elX + dx
    }
    if (resizeHandle.value.includes('s')) newHeight += dy
    if (resizeHandle.value.includes('n')) {
      newHeight -= dy
      newY = resizeStart.value.elY + dy
    }
    
    store.updateElement(selectedElementId.value, {
      width: Math.max(20, Math.round(newWidth)),
      height: Math.max(20, Math.round(newHeight)),
      x: Math.round(newX),
      y: Math.round(newY)
    })
  }
}

function handleMouseUp() {
  if (isDragging.value || isResizing.value) {
    store.saveHistory()
  }
  isDragging.value = false
  isResizing.value = false
}

function startResize(e: MouseEvent, handle: string) {
  const element = store.selectedElement
  if (!element) return
  
  isResizing.value = true
  resizeHandle.value = handle
  resizeStart.value = {
    x: e.clientX,
    y: e.clientY,
    width: element.width,
    height: element.height,
    elX: element.x,
    elY: element.y
  }
}

function handleDragOver(e: DragEvent) {
  e.preventDefault()
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  const type = e.dataTransfer?.getData('elementType') as ElementType
  if (!type || !currentPage.value || !wrapperRef.value) return
  
  const rect = wrapperRef.value.getBoundingClientRect()
  const canvasRect = (e.target as HTMLElement).closest('.editor-canvas')?.getBoundingClientRect() || rect
  
  const x = Math.round((e.clientX - canvasRect.left) / scale.value)
  const y = Math.round((e.clientY - canvasRect.top) / scale.value)
  
  const element = createDefaultElement(type, x, y)
  store.addElement(element)
  store.saveHistory()
}

function createDefaultElement(type: ElementType, x: number, y: number): EditorElement {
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
      return { ...base, type: 'image', src: '', width: 300, height: 200, borderRadius: 0 } as ImageElement
    case 'text':
      return { ...base, type: 'text', content: '文字', width: 200, height: 50, fontFamily: 'Arial', fontSize: 24, fontWeight: 400, color: '#ffffff', textAlign: 'center', lineHeight: 1.5 } as TextElement
    case 'rect':
      return { ...base, type: 'rect', width: 200, height: 150, fill: '#409eff', border: 'none', borderRadius: 0 } as RectElement
    case 'circle':
      return { ...base, type: 'circle', width: 150, height: 150, fill: '#67c23a', border: 'none' } as CircleElement
    case 'video':
      return { ...base, type: 'video', src: '', width: 400, height: 300, autoplay: true, loop: true, muted: true } as VideoElement
  }
}

function calculateScale() {
  if (!wrapperRef.value || !currentPage.value) return
  
  const wrapper = wrapperRef.value
  const padding = 40
  const availableWidth = wrapper.clientWidth - padding * 2
  const availableHeight = wrapper.clientHeight - padding * 2
  
  const scaleX = availableWidth / currentPage.value.width
  const scaleY = availableHeight / currentPage.value.height
  
  scale.value = Math.min(scaleX, scaleY, 1)
}

onMounted(() => {
  calculateScale()
  window.addEventListener('resize', calculateScale)
})

onUnmounted(() => {
  window.removeEventListener('resize', calculateScale)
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
  padding: 40px;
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
  position: absolute;
  cursor: move;
  user-select: none;
}

.canvas-element.hidden {
  opacity: 0.3;
}

.canvas-element.selected .selection-border {
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  border: 2px solid #409eff;
  pointer-events: none;
}

.resize-handle {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #409eff;
  border: 1px solid #fff;
}

.resize-handle.nw { top: -5px; left: -5px; cursor: nw-resize; }
.resize-handle.ne { top: -5px; right: -5px; cursor: ne-resize; }
.resize-handle.sw { bottom: -5px; left: -5px; cursor: sw-resize; }
.resize-handle.se { bottom: -5px; right: -5px; cursor: se-resize; }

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
</style>
