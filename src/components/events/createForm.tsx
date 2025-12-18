'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { SignInValues, SignInFormSchema } from '@/schemas/auth'
import { authClient } from '@/lib/auth-client'
import { redirect } from 'next/navigation'

export function CreateEventForm () {
  const form = useForm<SignInValues>({
    resolver: zodResolver(SignInFormSchema),
    defaultValues: {
      email: '',
      password: ''
    },
  })

  async function onSubmit (values: SignInValues) {
    await authClient.signIn.email(values, {
      onSuccess: () => redirect('/dashboard'),
      onError: (ctx) => {
        form.setError('root', { message: ctx.error.message })
      }
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder='john@example.com' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <Input type='password' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.formState.errors.root && (
          <p className='text-red-500 text-sm'>{form.formState.errors.root.message}</p>
        )}

        <Button type='submit' disabled={form.formState.isSubmitting} className='w-full'>
          {form.formState.isSubmitting ? 'Cargando...' : 'Iniciar sesión'}
        </Button>
      </form>
    </Form>
  )
}
