# 数字标牌节目编辑器实现计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan.

**Goal:** 创建可独立发布的 Vue 3 节目编辑器，支持多页面、JSON Schema 输出，供其他项目引入使用

**Architecture:** 组件化架构，Editor 核心 + 可插拔组件系统 + Pinia 状态管理，发布为 npm 包

**Tech Stack:** Vue 3 + TypeScript + Vite + Pinia

---

## 项目结构

```
signage-editor/
├── src/
│   ├── components/editor/    # 编辑器核心组件
│   ├── stores/editor.ts      # Pinia store
│   ├── types/index.ts        # 类型定义
│   ├── utils/uuid.ts         # 工具函数
│   └── index.ts              # 入口文件
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Chunk 1: 项目初始化与类型定义

### Task 1: 初始化 Vite + Vue 3 + TypeScript 项目

- [ ] 创建 package.json (vue, pinia, vite 依赖)
- [ ] 创建 vite.config.ts (lib 模式构建)
- [ ] 创建 tsconfig.json
- [ ] 创建 index.html, src/main.ts, src/App.vue
- [ ] 安装依赖并验证

### Task 2: 类型定义

- [ ] 创建 src/types/index.ts
- [ ] 定义: ElementType, EditorElement, Page, Program 等类型

---

## Chunk 2: 状态管理与工具函数

### Task 3: Pinia Store

- [ ] 创建 src/utils/uuid.ts (generateId, generatePageId)
- [ ] 创建 src/stores/editor.ts
- [ ] 实现: addElement, updateElement, deleteElement, moveElement
- [ ] 实现: addPage, deletePage, copyPage, selectPage
- [ ] 实现: undo, redo, exportJSON, importJSON

---

## Chunk 3: 核心编辑器组件

### Task 4: EditorCanvas.vue (画布)

- [ ] 实现画布容器，支持自定义分辨率
- [ ] 实现 scale 缩放适配屏幕
- [ ] 实现元素渲染 (图片/文字/矩形/圆形/视频)
- [ ] 实现拖拽移动元素
- [ ] 实现调整大小 (4角手柄)
- [ ] 实现元素选中

### Task 5: ComponentPanel.vue (组件库)

- [ ] 展示可添加的组件列表
- [ ] 实现 dragstart 拖拽事件

### Task 6: PropertiesPanel.vue (属性面板)

- [ ] 显示选中元素的属性
- [ ] 实现通用属性编辑 (x, y, width, height, rotation, opacity, visible)
- [ ] 实现各类型特有属性编辑

### Task 7: LayersPanel.vue (图层)

- [ ] 显示元素列表
- [ ] 实现上移/下移/删除/显隐操作

### Task 8: PagePanel.vue (页面管理)

- [ ] 显示页面列表
- [ ] 实现添加/复制/删除/选择页面

### Task 9: EditorToolbar.vue (工具栏)

- [ ] 节目名称编辑
- [ ] 撤销/重做按钮
- [ ] 分辨率选择器 (预设+自定义)
- [ ] 导出/导入 JSON

### Task 10: 主入口集成

- [ ] 创建 src/components/editor/index.ts
- [ ] 创建 src/index.ts (npm 包入口)
- [ ] 整合 App.vue

---

## Chunk 4: 完善与构建

### Task 11: 拖拽添加元素

- [ ] EditorCanvas 添加 @drop 事件
- [ ] 实现 createDefaultElement 创建默认元素

### Task 12: 构建测试

- [ ] npm run build
- [ ] 验证 UMD/ESM 输出

---

## 后续扩展

1. 动画系统 (入场/退场/持续)
2. 页面切换效果
3. 扩展组件 (网页嵌入、天气、时钟)
4. 发布到 npm
