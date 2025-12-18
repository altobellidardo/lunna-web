import { AdviceStoreProvider } from './advice-store-provider'

export function ZustandProvider ({ children } : { children: React.ReactNode }) {
  return (
    <AdviceStoreProvider>
      {children}
    </AdviceStoreProvider>
  )
}
