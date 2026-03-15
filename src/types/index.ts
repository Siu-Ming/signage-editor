export type ElementType = 'image' | 'text' | 'rect' | 'circle' | 'video'

export interface BaseElement {
  id: string
  type: ElementType
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  visible: boolean
  rotation: number
  opacity: number
}

export interface ImageElement extends BaseElement {
  type: 'image'
  src: string
  borderRadius: number
}

export interface TextElement extends BaseElement {
  type: 'text'
  content: string
  fontFamily: string
  fontSize: number
  fontWeight: number
  color: string
  textAlign: 'left' | 'center' | 'right'
  lineHeight: number
}

export interface RectElement extends BaseElement {
  type: 'rect'
  fill: string
  border: string
  borderRadius: number
}

export interface CircleElement extends BaseElement {
  type: 'circle'
  fill: string
  border: string
}

export interface VideoElement extends BaseElement {
  type: 'video'
  src: string
  autoplay: boolean
  loop: boolean
  muted: boolean
}

export type EditorElement = ImageElement | TextElement | RectElement | CircleElement | VideoElement

export interface Page {
  id: string
  name: string
  width: number
  height: number
  background: string
  transition: 'none' | 'fade' | 'slide'
  elements: EditorElement[]
}

export interface Program {
  id: string
  name: string
  pages: Page[]
  currentPageIndex: number
}

export interface ResolutionPreset {
  label: string
  width: number
  height: number
}
