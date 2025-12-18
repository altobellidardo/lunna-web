import { Smartphone, Shield, Zap, Star, Globe, HeadphonesIcon } from 'lucide-react'

const features = [
  {
    icon: Smartphone,
    title: 'App móvil intuitiva',
    description: 'Compra y gestiona tus tickets desde cualquier lugar con nuestra app fácil de usar.'
  },
  {
    icon: Shield,
    title: 'Pagos seguros',
    description: 'Transacciones 100% seguras con los mejores sistemas de encriptación.'
  },
  {
    icon: Zap,
    title: 'Confirmación instantánea',
    description: 'Recibe tus tickets al instante vía email y notificación push.'
  },
  {
    icon: Star,
    title: 'Acceso VIP',
    description: 'Beneficios exclusivos y early access a los eventos más esperados.'
  },
  {
    icon: Globe,
    title: 'Red nacional',
    description: 'Las mejores discotecas en toda la red Lunna.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Soporte 24/7',
    description: 'Nuestro equipo siempre disponible para ayudarte.'
  }
]

export function Features () {
  return (
    <section id='features' className='py-24 px-6 relative'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4 text-balance'>Todo lo que necesitas en un solo lugar</h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto text-balance'>
            Tecnología de punta para hacer tu experiencia nocturna inolvidable
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature, i) => (
            <div
              key={i}
              className='bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10'
            >
              <div className='w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4'>
                <feature.icon className='w-6 h-6 text-primary' />
              </div>
              <h3 className='text-xl font-semibold mb-3'>{feature.title}</h3>
              <p className='text-muted-foreground leading-relaxed'>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
