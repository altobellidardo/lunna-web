'use client'

import { GoogleIcon } from '../icons/google'
import { authClient } from '@/lib/auth-client'
import { Button } from '../ui/button'

export function GoogleButton ({ text }: { text: string }) {
  const signIn = async () => {
    await authClient.signIn.social({
      provider: 'google',
      callbackURL: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`
    })
  }

  return (
    <Button variant='outline' className='hover:text-primary w-full flex items-center justify-center gap-2' onClick={signIn}>
      <GoogleIcon />
      {text} con Google
    </Button>
  )
}
