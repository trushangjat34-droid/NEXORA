import Dexie, { type Table } from 'dexie'

export interface Profile { id: 'me'; name: string; salt: string; hash: string; iterations: number; createdAt: number }
export interface Setting { key: string; value: unknown }
export interface HistoryItem { id?: number; at: number; toolId: string; kind: 'file-saved' | 'task-saved' | 'task-routed' | 'template-saved'; title: string }
export interface SavedFile { id?: number; toolId: string; name: string; size: number; type: string; at: number; blob: Blob }
export interface Template { id?: number; toolId: string; title: string; instruction: string; at: number }

class NexoraDB extends Dexie {
  profile!: Table<Profile, string>
  settings!: Table<Setting, string>
  history!: Table<HistoryItem, number>
  files!: Table<SavedFile, number>
  templates!: Table<Template, number>
  constructor() {
    super('nexora')
    this.version(1).stores({
      profile: 'id', settings: 'key', history: '++id, at, toolId', files: '++id, toolId, at', templates: '++id, toolId, at'
    })
  }
}

export const db = new NexoraDB()

export async function logHistory(item: Omit<HistoryItem, 'id' | 'at'>) {
  await db.history.add({ ...item, at: Date.now() })
}

export async function wipeEverything() {
  await db.delete()
  sessionStorage.clear()
  localStorage.clear()
  if ('caches' in window) { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))) }
}
