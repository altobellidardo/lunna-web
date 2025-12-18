'use client'

import { type ReactNode, createContext, useState, useContext } from 'react'
import { useStore } from 'zustand'

import { type AdviceStore, createAdviceStore } from '@/stores/advice-store'

export type AdviceStoreApi = ReturnType<typeof createAdviceStore>

export const AdviceStoreContext = createContext<AdviceStoreApi | undefined>(
  undefined
)

export interface AdviceStoreProviderProps {
  children: ReactNode
}

export const AdviceStoreProvider = ({
  children,
}: AdviceStoreProviderProps) => {
  const [store] = useState(() => createAdviceStore())
  return (
    <AdviceStoreContext.Provider value={store}>
      {children}
    </AdviceStoreContext.Provider>
  )
}

export const useAdviceStore = <T,>(
  selector: (store: AdviceStore) => T
): T => {
  const adviceStoreContext = useContext(AdviceStoreContext)
  if (!adviceStoreContext) {
    throw new Error('useAdviceStore must be used within AdviceStoreProvider')
  }

  return useStore(adviceStoreContext, selector)
}
