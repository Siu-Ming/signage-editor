<template>
  <div class="properties-panel">
    <h3>属性</h3>
    <template v-if="selectedElement">
      <div class="property-group">
        <h4>通用</h4>
        <div class="property-row">
          <label>X</label>
          <input type="number" :value="selectedElement.x" @input="update('x', +($event.target as HTMLInputElement).value)" />
        </div>
        <div class="property-row">
          <label>Y</label>
          <input type="number" :value="selectedElement.y" @input="update('y', +($event.target as HTMLInputElement).value)" />
        </div>
        <div class="property-row">
          <label>宽度</label>
          <input type="number" :value="selectedElement.width" @input="update('width', +($event.target as HTMLInputElement).value)" />
        </div>
        <div class="property-row">
          <label>高度</label>
          <input type="number" :value="selectedElement.height" @input="update('height', +($event.target as HTMLInputElement).value)" />
        </div>
        <div class="property-row">
          <label>旋转</label>
          <input type="number" :value="selectedElement.rotation" @input="update('rotation', +($event.target as HTMLInputElement).value)" />
        </div>
        <div class="property-row">
          <label>透明度</label>
          <input type="range" min="0" max="1" step="0.1" :value="selectedElement.opacity" @input="update('opacity', +($event.target as HTMLInputElement).value)" />
        </div>
        <div class="property-row">
          <label>显示</label>
          <input type="checkbox" :checked="selectedElement.visible" @change="update('visible', ($event.target as HTMLInputElement).checked)" />
        </div>
      </div>

      <template v-if="selectedElement.type === 'image'">
        <div class="property-group">
          <h4>图片</h4>
          <div class="property-row">
            <label>地址</label>
            <input type="text" :value="(selectedElement as any).src" @input="updateElement('src', ($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>圆角</label>
            <input type="number" :value="(selectedElement as any).borderRadius" @input="updateElement('borderRadius', +($event.target as HTMLInputElement).value)" />
          </div>
        </div>
      </template>

      <template v-if="selectedElement.type === 'text'">
        <div class="property-group">
          <h4>文字</h4>
          <div class="property-row full">
            <textarea :value="(selectedElement as any).content" @input="updateElement('content', ($event.target as HTMLTextAreaElement).value)"></textarea>
          </div>
          <div class="property-row">
            <label>字号</label>
            <input type="number" :value="(selectedElement as any).fontSize" @input="updateElement('fontSize', +($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>颜色</label>
            <input type="color" :value="(selectedElement as any).color" @input="updateElement('color', ($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>对齐</label>
            <select :value="(selectedElement as any).textAlign" @change="updateElement('textAlign', ($event.target as HTMLSelectElement).value)">
              <option value="left">左对齐</option>
              <option value="center">居中</option>
              <option value="right">右对齐</option>
            </select>
          </div>
        </div>
      </template>

      <template v-if="selectedElement.type === 'rect'">
        <div class="property-group">
          <h4>矩形</h4>
          <div class="property-row">
            <label>填充</label>
            <input type="color" :value="(selectedElement as any).fill" @input="updateElement('fill', ($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>边框</label>
            <input type="text" :value="(selectedElement as any).border" @input="updateElement('border', ($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>圆角</label>
            <input type="number" :value="(selectedElement as any).borderRadius" @input="updateElement('borderRadius', +($event.target as HTMLInputElement).value)" />
          </div>
        </div>
      </template>

      <template v-if="selectedElement.type === 'circle'">
        <div class="property-group">
          <h4>圆形</h4>
          <div class="property-row">
            <label>填充</label>
            <input type="color" :value="(selectedElement as any).fill" @input="updateElement('fill', ($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>边框</label>
            <input type="text" :value="(selectedElement as any).border" @input="updateElement('border', ($event.target as HTMLInputElement).value)" />
          </div>
        </div>
      </template>

      <template v-if="selectedElement.type === 'video'">
        <div class="property-group">
          <h4>视频</h4>
          <div class="property-row">
            <label>地址</label>
            <input type="text" :value="(selectedElement as any).src" @input="updateElement('src', ($event.target as HTMLInputElement).value)" />
          </div>
          <div class="property-row">
            <label>自动播放</label>
            <input type="checkbox" :checked="(selectedElement as any).autoplay" @change="updateElement('autoplay', ($event.target as HTMLInputElement).checked)" />
          </div>
          <div class="property-row">
            <label>循环</label>
            <input type="checkbox" :checked="(selectedElement as any).loop" @change="updateElement('loop', ($event.target as HTMLInputElement).checked)" />
          </div>
        </div>
      </template>
    </template>
    <template v-else>
      <p class="no-selection">请选择元素</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useEditorStore } from '../../stores/editor'
import type { EditorElement } from '../../types'

const store = useEditorStore()
const selectedElement = computed(() => store.selectedElement)

function update(key: string, value: number | boolean) {
  if (selectedElement.value) {
    store.saveHistory()
    store.updateElement(selectedElement.value.id, { [key]: value })
  }
}

function updateElement(key: string, value: any) {
  if (selectedElement.value) {
    store.saveHistory()
    store.updateElement(selectedElement.value.id, { [key]: value } as Partial<EditorElement>)
  }
}
</script>

<style scoped>
.properties-panel {
  width: 260px;
  background: #fff;
  border-left: 1px solid #ddd;
  padding: 16px;
  overflow-y: auto;
}

.properties-panel h3 {
  margin-bottom: 16px;
  font-size: 14px;
  color: #333;
}

.property-group {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

.property-group h4 {
  margin-bottom: 8px;
  font-size: 12px;
  color: #666;
}

.property-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  gap: 8px;
}

.property-row label {
  width: 50px;
  font-size: 12px;
  color: #666;
}

.property-row input[type="number"],
.property-row input[type="text"],
.property-row select {
  flex: 1;
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
}

.property-row.full {
  flex-direction: column;
}

.property-row.full textarea {
  width: 100%;
  height: 60px;
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
  resize: vertical;
}

.property-row input[type="range"] {
  flex: 1;
}

.property-row input[type="color"] {
  width: 40px;
  height: 24px;
  padding: 0;
  border: 1px solid #ddd;
  cursor: pointer;
}

.property-row input[type="checkbox"] {
  width: 16px;
  height: 16px;
}

.no-selection {
  color: #999;
  font-size: 13px;
  text-align: center;
  padding: 20px;
}
</style>
