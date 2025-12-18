import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { SignUpForm } from '../../../components/auth/signUpForm'
import Link from 'next/link'
import { GoogleButton } from '@/components/auth/google'

async function SignUpPage () {
  return (
    <main className='min-h-screen flex items-center justify-center'>
      <Card className='w-full max-w-sm'>
        <CardHeader>
          <CardTitle>Crea tu cuenta</CardTitle>
          <CardDescription>
            Complete el formulario para crear una cuenta
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SignUpForm />
          <div className='flex justify-center items-center pt-4'>
            <Link href='/auth/signin'>
              <Button variant='link' className='text-md'>
                Iniciar sesión
              </Button>
            </Link>
          </div>
        </CardContent>

        <CardFooter className='flex-col gap-2'>
          <GoogleButton text='Registrarse' />
        </CardFooter>
      </Card>
    </main>
  )
}

export default SignUpPage
