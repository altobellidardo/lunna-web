import type { Metadata } from 'next'
import { Geist, Geist_Mono as GeistMono } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import { CircleAlert, CircleCheck, CircleChevronRight, TriangleAlert } from 'lucide-react'
import { ZustandProvider } from '@/providers/zustand-provider'
import { Header } from '@/components/header'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = GeistMono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Lunna',
  description:
    'Plataforma especializada en venta de tickets para discotecas. Beneficios exclusivos para RRPP y acceso VIP.'
}

export default function RootLayout ({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='es'>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}>
        <Toaster
          swipeDirections={['left', 'right']}
          richColors
          icons={{
            error: <TriangleAlert />,
            success: <CircleCheck />,
            warning: <CircleAlert />,
            info: <CircleChevronRight />
          }}
        />
        <ZustandProvider>
          <div className='min-h-screen'>
            <Header />
            {children}
          </div>
        </ZustandProvider>
      </body>
    </html>
  )
}
