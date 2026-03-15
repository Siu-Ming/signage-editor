# Signage Editor

数字标牌节目编辑器 - 基于 Vue 3 + TypeScript + Vite 构建的可视化编辑组件库。

## 功能

- **多页面管理**：支持添加、复制、删除页面
- **组件库**：支持图片、文字、矩形、圆形、视频等元素
- **画布编辑**：拖拽移动、调整大小、元素选中
- **属性编辑**：位置、尺寸、旋转、透明度等属性配置
- **图层管理**：上移/下移、删除、显隐控制
- **撤销/重做**：完整的撤销重做功能
- **导入/导出**：JSON 格式导入导出节目数据

## 技术栈

- Vue 3
- TypeScript
- Vite
- Pinia
- Element Plus
- draggable-resizable-vue3

## 安装

```bash
npm install
```

## 开发

```bash
npm run dev
```

## 构建

```bash
npm run build
```

## 使用

作为 npm 包引入：

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import SignageEditor from 'signage-editor'
import 'signage-editor/dist/style.css'

import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.use(ElementPlus)
app.use(SignageEditor)
app.mount('#app')
```
