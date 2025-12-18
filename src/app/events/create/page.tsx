import { CreateEventForm } from '@/components/events/createForm'
import { Header } from '@/components/header'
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

async function CreateEventPage () {
  return (
    <div className='min-h-screen'>
      <Header />
      <main className='min-h-screen flex items-center justify-center'>
        <Card className='w-full max-w-sm'>
          <CardHeader>
            <CardTitle>Crea tu evento</CardTitle>
            <CardDescription>
              Complete el formulario para crear un evento
            </CardDescription>
          </CardHeader>

          <CardContent>
            <CreateEventForm />
            <div className='flex justify-center items-center pt-4'>
              <Link href='/auth/signin'>
                <Button variant='link' className='text-md'>
                  Iniciar sesión
                </Button>
              </Link>
            </div>
          </CardContent>

          <CardFooter className='flex-col gap-2'>
            {/* <GoogleButton text='Registrarse' /> */}
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}

export default CreateEventPage
