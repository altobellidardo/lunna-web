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
import { RecoverValues, RecoverFormSchema } from '@/schemas/auth'

export function RecoverForm () {
  const form = useForm<RecoverValues>({
    resolver: zodResolver(RecoverFormSchema),
    defaultValues: {
      email: '',
    },
  })

  async function onSubmit (values: RecoverValues) {
    // TODO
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

        {form.formState.errors.root && (
          <p className='text-red-500 text-sm'>{form.formState.errors.root.message}</p>
        )}

        <Button type='submit' disabled={form.formState.isSubmitting} className='w-full'>
          {form.formState.isSubmitting ? 'Cargando...' : 'Enviar correo'}
        </Button>
      </form>
    </Form>
  )
}
