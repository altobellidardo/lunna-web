import { TreePalm } from 'lucide-react'
import Link from 'next/link'
import { getSession } from '@/lib/auth-actions'
import { HeaderButtons } from './headerButtons'
import { Suspense } from 'react'

async function HeaderCaller () {
  const session = await getSession()
  return <HeaderButtons session={session} />
}

function HeaderSkeleton () {
  return <div className='w-24 h-8 bg-muted rounded-lg blur-sm' />
}

export function Header () {
  return (
    <nav className='px-6 py-6'>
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

        <Suspense fallback={<HeaderSkeleton />}>
          <HeaderCaller />
        </Suspense>
      </div>
    </nav>
  )
}
