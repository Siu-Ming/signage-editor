export function generateId(): string {
  return 'el-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

export function generatePageId(): string {
  return 'page-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

export function generateProgramId(): string {
  return 'program-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}
