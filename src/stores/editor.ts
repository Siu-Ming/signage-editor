import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Program, Page, EditorElement } from '../types'
import { generateId, generatePageId, generateProgramId } from '../utils/uuid'

export const useEditorStore = defineStore('editor', () => {
  const program = ref<Program>({
    id: generateProgramId(),
    name: '未命名节目',
    pages: [{
      id: generatePageId(),
      name: '页面 1',
      width: 1920,
      height: 1080,
      background: '#000000',
      transition: 'none',
      elements: []
    }],
    currentPageIndex: 0
  })

  const selectedElementId = ref<string | null>(null)
  const selectedPageIndex = ref(0)
  const zoom = ref(1)
  
  const history = ref<{
    past: Program[]
    future: Program[]
  }>({
    past: [],
    future: []
  })

  const currentPage = computed(() => program.value.pages[selectedPageIndex.value])
  
  const selectedElement = computed(() => {
    if (!selectedElementId.value || !currentPage.value) return null
    return currentPage.value.elements.find(el => el.id === selectedElementId.value) || null
  })

  function saveHistory() {
    history.value.past.push(JSON.parse(JSON.stringify(program.value)))
    if (history.value.past.length > 50) {
      history.value.past.shift()
    }
    history.value.future = []
  }

  function undo() {
    if (history.value.past.length === 0) return
    const previous = history.value.past.pop()!
    history.value.future.push(JSON.parse(JSON.stringify(program.value)))
    program.value = previous
  }

  function redo() {
    if (history.value.future.length === 0) return
    const next = history.value.future.pop()!
    history.value.past.push(JSON.parse(JSON.stringify(program.value)))
    program.value = next
  }

  function addElement(element: EditorElement) {
    currentPage.value.elements.push(element)
    selectedElementId.value = element.id
  }

  function updateElement(id: string, updates: Partial<EditorElement>) {
    const index = currentPage.value.elements.findIndex(el => el.id === id)
    if (index !== -1) {
      currentPage.value.elements[index] = { ...currentPage.value.elements[index], ...updates } as EditorElement
    }
  }

  function deleteElement(id: string) {
    currentPage.value.elements = currentPage.value.elements.filter(el => el.id !== id)
    if (selectedElementId.value === id) {
      selectedElementId.value = null
    }
  }

  function selectElement(id: string | null) {
    selectedElementId.value = id
  }

  function moveElement(id: string, direction: 'up' | 'down') {
    const elements = currentPage.value.elements
    const index = elements.findIndex(el => el.id === id)
    if (index === -1) return
    
    if (direction === 'up' && index < elements.length - 1) {
      [elements[index], elements[index + 1]] = [elements[index + 1], elements[index]]
    } else if (direction === 'down' && index > 0) {
      [elements[index], elements[index - 1]] = [elements[index - 1], elements[index]]
    }
    
    elements.forEach((el, i) => el.zIndex = i)
  }

  function addPage() {
    const newPage: Page = {
      id: generatePageId(),
      name: `页面 ${program.value.pages.length + 1}`,
      width: 1920,
      height: 1080,
      background: '#000000',
      transition: 'none',
      elements: []
    }
    program.value.pages.push(newPage)
    selectedPageIndex.value = program.value.pages.length - 1
  }

  function deletePage(index: number) {
    if (program.value.pages.length <= 1) return
    program.value.pages.splice(index, 1)
    if (selectedPageIndex.value >= program.value.pages.length) {
      selectedPageIndex.value = program.value.pages.length - 1
    }
  }

  function copyPage(index: number) {
    const source = program.value.pages[index]
    const newPage: Page = {
      ...JSON.parse(JSON.stringify(source)),
      id: generatePageId(),
      name: `${source.name} (副本)`
    }
    newPage.elements.forEach(el => el.id = generateId())
    program.value.pages.splice(index + 1, 0, newPage)
    selectedPageIndex.value = index + 1
  }

  function selectPage(index: number) {
    selectedPageIndex.value = index
    selectedElementId.value = null
  }

  function updatePage(index: number, updates: Partial<Page>) {
    program.value.pages[index] = { ...program.value.pages[index], ...updates }
  }

  function setProgramName(name: string) {
    program.value.name = name
  }

  function exportJSON() {
    return JSON.stringify(program.value, null, 2)
  }

  function importJSON(json: string) {
    try {
      const data = JSON.parse(json) as Program
      program.value = data
      selectedElementId.value = null
      selectedPageIndex.value = 0
      history.value = { past: [], future: [] }
    } catch (e) {
      console.error('Invalid JSON:', e)
    }
  }

  return {
    program,
    selectedElementId,
    selectedPageIndex,
    zoom,
    history,
    currentPage,
    selectedElement,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    moveElement,
    addPage,
    deletePage,
    copyPage,
    selectPage,
    updatePage,
    setProgramName,
    exportJSON,
    importJSON,
    undo,
    redo,
    saveHistory
  }
})
