import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { THEME_DEFAULT, ThemeItem, themes } from './shared';

export interface ContextValue {
  /** 当前激活的应用 key（用于任务栏与桌面联动） */
  activeAppKey: string | null
  setActiveAppKey: (key: string | null) => void;

  theme: string;
  setTheme: (key: string) => void;
}

const context = createContext<ContextValue | undefined>(undefined)
const { Provider } = context
export function ContextProvider({ children }: { children: ReactNode }) {
  const [activeAppKey, setActiveAppKey] = useState<string | null>(null)
  const [theme, setTheme] = useState<string>(THEME_DEFAULT)

  const value = useMemo<ContextValue>(
    () => ({ 
      activeAppKey, 
      setActiveAppKey,
      theme, 
      setTheme
    }),
    [activeAppKey],
  )

  useEffect(() => {
    document.body.setAttribute('data-theme', theme)
  }, [theme])

  return <Provider value={value}>{children}</Provider>
}

export function useHomeContext(): ContextValue {
  const ctx = useContext(context)
  if (!ctx) {
    throw new Error('useHomeContext 必须在 ContextProvider 内使用')
  }
  return ctx
}