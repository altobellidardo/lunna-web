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
import { RecoverForm } from '../../../components/auth/recoverForm'

async function RecoverPage () {
  return (
    <main className='min-h-screen flex items-center justify-center'>
      <Card className='w-full max-w-sm'>
        <CardHeader>
          <CardTitle>Recuperar contraseña</CardTitle>
          <CardDescription>
            Si tienes problemas para iniciar sesión, puedes recuperar tu contraseña
          </CardDescription>
        </CardHeader>

        <CardContent>
          <RecoverForm />
        </CardContent>

        <CardFooter className='flex-col gap-2'>
          <Link href='/auth/signin'>
            <Button variant='link' className='text-md'>
              volver a iniciar sesión
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  )
}

export default RecoverPage
