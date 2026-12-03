import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export interface ContextValue {
  /** 当前激活的应用 key（用于任务栏与桌面联动） */
  activeAppKey: string | null
  setActiveAppKey: (key: string | null) => void
  /** 当前时间字符串，由状态栏/任务栏共享 */
  now: Date
  setNow: (d: Date) => void
}

const context = createContext<ContextValue | undefined>(undefined)
const { Provider } = context
export function ContextProvider({ children }: { children: ReactNode }) {
  const [activeAppKey, setActiveAppKey] = useState<string | null>(null)
  const [now, setNow] = useState<Date>(new Date())

  const value = useMemo<ContextValue>(
    () => ({ activeAppKey, setActiveAppKey, now, setNow }),
    [activeAppKey, now],
  )

  return <Provider value={value}>{children}</Provider>
}

export function useHomeContext(): ContextValue {
  const ctx = useContext(context)
  if (!ctx) {
    throw new Error('useApp 必须在 AppProvider 内使用')
  }
  return ctx
}