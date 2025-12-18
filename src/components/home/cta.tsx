import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Cta () {
  return (
    <section className='py-24 px-6 relative overflow-hidden'>
      <div className='absolute inset-0 bg-linear-to-br from-primary/20 via-secondary/10 to-background' />
      <div className='absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl' />
      <div className='absolute bottom-20 right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl' />

      <div className='max-w-4xl mx-auto text-center relative z-10'>
        <h2 className='text-4xl md:text-6xl font-bold mb-6 text-balance'>¿Listo para vivir la noche?</h2>

        <p className='text-lg md:text-xl text-muted-foreground mb-10 text-balance leading-relaxed'>
          Únete a miles de usuarios que ya están disfrutando de la mejor vida nocturna con Lunna
        </p>

        <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
          <Button size='lg' className='bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-14'>
            Comenzar ahora
            <ArrowRight className='w-5 h-5 ml-2' />
          </Button>
          <Button size='lg' variant='outline' className='border-border bg-card/50 backdrop-blur-sm text-base px-8 h-14'>
            Ver demo
          </Button>
        </div>

        <div className='mt-12 flex items-center justify-center gap-8 flex-wrap text-sm text-muted-foreground'>
          <div className='flex items-center gap-2'>
            <div className='w-2 h-2 bg-primary rounded-full' />
            <span>Sin comisiones ocultas</span>
          </div>
          <div className='flex items-center gap-2'>
            <div className='w-2 h-2 bg-primary rounded-full' />
            <span>Cancelación gratuita</span>
          </div>
          <div className='flex items-center gap-2'>
            <div className='w-2 h-2 bg-primary rounded-full' />
            <span>Soporte 24/7</span>
          </div>
        </div>
      </div>
    </section>
  )
}
