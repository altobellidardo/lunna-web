import { toast } from 'sonner'
import { createStore } from 'zustand/vanilla'

export type AdviceState = {
  backendError: boolean
}

export type AdviceActions = {
  triggerBackendError: () => void
}

export type AdviceStore = AdviceState & AdviceActions

export const defaultInitState: AdviceState = {
  backendError: false,
}

export const createAdviceStore = (
  initState: AdviceState = defaultInitState
) => {
  return createStore<AdviceStore>()((set) => ({
    ...initState,
    triggerBackendError: () => set((state) => {
      if (!state.backendError) {
        toast.error('Sin conexión con el servidor.')
      }
      return { backendError: true }
    }),
  }))
}
