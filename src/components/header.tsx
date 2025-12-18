import { TreePalm } from 'lucide-react'
import Link from 'next/link'
import { getSession } from '@/lib/auth-actions'
import { HeaderButtons } from './headerButtons'

export async function Header () {
  const session = await getSession()

  return (
    <nav className='absolute top-0 left-0 right-0 z-50 px-6 py-6'>
      <div className='max-w-7xl mx-auto flex items-center justify-between'>
        <Link href='/' className='flex items-center gap-2 hover:underline'>
          <div className='w-10 h-10 bg-primary rounded-lg flex items-center justify-center'>
            <TreePalm className='w-6 h-6 text-primary-foreground' />
          </div>
          <span className='text-2xl font-bold text-foreground'>Lunna</span>
        </Link>

        <div className='hidden md:flex items-center gap-8'>
          <a href='#features' className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
            Características
          </a>
          <a href='#benefits' className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
            Beneficios
          </a>
          <a href='#rrpp' className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
            Para RRPP
          </a>
        </div>

        <HeaderButtons session={session} />
      </div>
    </nav>
  )
}
