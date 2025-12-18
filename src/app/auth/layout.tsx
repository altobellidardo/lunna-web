import { Header } from '@/components/header'
import { getSession } from '@/lib/auth-actions'
import { redirect } from 'next/navigation'

async function AuthLayout ({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession()
  if (session.data) redirect('/dashboard')

  return (
    <div className='min-h-screen'>
      <Header />
      {children}
    </div>
  )
}

export default AuthLayout
