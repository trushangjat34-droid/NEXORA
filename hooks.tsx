import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { liveQuery } from 'dexie'
import { Toast } from '../ui/common'

export function useLive<T>(query: () => Promise<T>, initial: T, deps: unknown[] = []): T {
  const [v, setV] = useState<T>(initial)
  useEffect(() => {
    const sub = liveQuery(query).subscribe({ next: setV, error: () => {} })
    return () => sub.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return v
}

const ToastCtx = createContext<(m: string) => void>(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null)
  const clear = useCallback(() => setMsg(null), [])
  return <ToastCtx.Provider value={setMsg}>{children}{msg && <Toast message={msg} onDone={clear} />}</ToastCtx.Provider>
}
