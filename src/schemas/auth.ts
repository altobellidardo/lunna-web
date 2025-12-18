import z from 'zod'

export const SignUpFormSchema = z.object({
  name: z.string()
    .min(5, { message: 'El nombre debe tener al menos 5 caracteres.' })
    .trim(),
  email: z.email()
    .min(1, { message: 'El correo electrónico es requerido.' })
    .trim(),
  password: z.string()
    .min(8, { message: 'La contraseña debe tener al menos 8 caracteres.' })
    .trim(),
})
export type SignUpValues = z.infer<typeof SignUpFormSchema>

export const SignInFormSchema = SignUpFormSchema.omit({ name: true })
export type SignInValues = z.infer<typeof SignInFormSchema>

export const RecoverFormSchema = SignInFormSchema.pick({ email: true })
export type RecoverValues = z.infer<typeof RecoverFormSchema>
