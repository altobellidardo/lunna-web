'use client'

import { authClient } from '@/lib/auth-client'
import { Button } from '../ui/button'

export function SignOut () {
  async function handleClick () {
    await authClient.signOut()
    window.location.reload()
  }

  return (
    <Button variant='outline' size='sm' onClick={handleClick}>
      Cerrar sesión
    </Button>
  )
}
