import { Button } from '@/components/ui/button'
import { Ticket, Users } from 'lucide-react'
import { Header } from '@/components/header'

export function Hero () {
  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      {/* Background decorative elements */}
      <div className='absolute inset-0 bg-linear-to-b from-background via-background/95 to-background' />
      <div className='absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse' />
      <div className='absolute bottom-20 left-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000' />

      {/* Navigation */}
      <Header />

      {/* Hero content */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 text-center'>
        <div className='mt-24 inline-flex items-center gap-2 px-4 py-2 bg-card/50 backdrop-blur-sm border border-border rounded-full mb-8'>
          <span className='relative flex h-2 w-2'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75' />
            <span className='relative inline-flex rounded-full h-2 w-2 bg-primary' />
          </span>
          <span className='text-sm text-muted-foreground'>Operando 24/7</span>
        </div>

        <h1 className='text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance'>
          La tiquetera para
          <span className='block bg-primary'>boliches</span>
        </h1>

        <p className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-balance leading-relaxed'>
          La plataforma líder en venta de tickets para las mejores discotecas. Accede a eventos exclusivos y disfruta de
          beneficios VIP.
        </p>

        <div className='flex flex-col sm:flex-row items-center justify-center gap-4 mb-16'>
          <Button size='lg' className='bg-primary text-primary-foreground hover:bg-secondary text-base px-8 h-12'>
            <Ticket className='w-5 h-5 mr-2' />
            Explorar eventos
          </Button>
          <Button size='lg' variant='outline' className='border-border bg-card/50 backdrop-blur-sm text-base px-8 h-12'>
            <Users className='w-5 h-5 mr-2' />
            Soy RRPP
          </Button>
        </div>

        {/* Stats */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto'>
          {[
            { number: '50+', label: 'Discotecas asociadas' },
            { number: '100K+', label: 'Usuarios activos' },
            { number: '500+', label: 'Eventos mensuales' },
            { number: '24/7', label: 'Soporte disponible' }
          ].map((stat, i) => (
            <div key={i} className='bg-card/30 backdrop-blur-sm border border-border rounded-xl p-6'>
              <div className='text-3xl font-bold text-primary mb-1'>{stat.number}</div>
              <div className='text-sm text-muted-foreground'>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
