import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import Link from 'next/link'
import { SignInForm } from '../../../components/auth/signInForm'
import { GoogleButton } from '@/components/auth/google'

async function SignUpPage () {
  return (
    <main className='min-h-screen flex items-center justify-center'>
      <Card className='w-full max-w-sm'>
        <CardHeader>
          <CardTitle>Ingresa a tu cuenta</CardTitle>
          <CardDescription>
            Complete el formulario para iniciar sesión
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SignInForm />
          <div className='flex justify-center items-center pt-4'>
            <Link href='/auth/signup'>
              <Button variant='link' className='text-md'>
                Registrarse
              </Button>
            </Link>
            <span>/</span>
            <Link href='/auth/recover'>
              <Button variant='link' className='text-md'>
                Recuperar contraseña
              </Button>
            </Link>
          </div>
        </CardContent>

        <CardFooter className='flex-col gap-2'>
          <GoogleButton text='Ingresar' />
        </CardFooter>
      </Card>
    </main>
  )
}

export default SignUpPage
