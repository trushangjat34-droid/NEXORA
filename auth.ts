import { db } from './db'

const ITER = 310_000
const enc = new TextEncoder()
const toHex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
const fromHex = (h: string): Uint8Array<ArrayBuffer> => new Uint8Array(h.match(/.{2}/g)!.map(x => parseInt(x, 16)))

async function derive(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
  return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256))
}

export async function hasAccount() { return (await db.profile.count()) > 0 }
export async function getProfile() { return db.profile.get('me') }

export async function createAccount(name: string, password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derive(password, salt, ITER)
  await db.profile.put({ id: 'me', name: name.trim(), salt: toHex(salt.buffer), hash, iterations: ITER, createdAt: Date.now() })
  sessionStorage.setItem('nexora-session', '1')
}

export async function login(password: string) {
  const p = await db.profile.get('me')
  if (!p) return false
  const h = await derive(password, fromHex(p.salt), p.iterations)
  if (h !== p.hash) return false
  sessionStorage.setItem('nexora-session', '1')
  return true
}

export const isLoggedIn = () => sessionStorage.getItem('nexora-session') === '1'
export const logout = () => sessionStorage.removeItem('nexora-session')
