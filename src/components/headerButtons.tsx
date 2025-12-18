'use client'

import Link from 'next/link'
import { Button } from './ui/button'
import { usePathname } from 'next/navigation'
import type { getSession } from '@/lib/auth-actions'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { useAdviceStore } from '@/providers/advice-store-provider'

type SessionRes = Awaited<ReturnType<typeof getSession>>

export function HeaderButtons ({ session }: { session: SessionRes }) {
  const pathname = usePathname()
  const { triggerBackendError, backendError } = useAdviceStore(
    (state) => state
  )

  useEffect(() => {
    if (session.error === 'Connection failed') {
      triggerBackendError()
    }
  }, [session.error, triggerBackendError])

  if (backendError) {
    return (
      <div className='flex items-center gap-2 text-destructive text-sm font-medium bg-destructive/10 px-3 py-1 rounded-full'>
        <span className='size-2 rounded-full bg-destructive animate-pulse' />
        Error de conexión
      </div>
    )
  }

  if (pathname.startsWith('/auth')) {
    return (
      <Button asChild variant='ghost' size='sm' className='gap-2'>
        <Link href='/'>
          <ArrowLeft className='w-4 h-4' />
          Inicio
        </Link>
      </Button>
    )
  }

  if (session?.data) {
    return (
      <Button asChild variant='ghost' className='gap-2'>
        <Link href='/dashboard'>
          <span>{session.data.user.name}</span>
        </Link>
      </Button>
    )
  }

  return (
    <div className='flex items-center gap-3'>
      <Button asChild variant='outline' size='sm'>
        <Link href='/auth/signin'>
          Iniciar sesión
        </Link>
      </Button>

      <Button asChild size='sm'>
        <Link href='/auth/signup'>
          Registrarse
        </Link>
      </Button>
    </div>
  )
}
