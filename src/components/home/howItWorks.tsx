import { Search, CreditCard, Smartphone, PartyPopper } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Explora eventos',
    description: 'Descubre las mejores fiestas en tu ciudad',
    number: '01'
  },
  {
    icon: CreditCard,
    title: 'Compra tu ticket',
    description: 'Pago seguro y confirmación instantánea',
    number: '02'
  },
  {
    icon: Smartphone,
    title: 'Recibe tu código',
    description: 'Tu ticket llega directo a tu móvil',
    number: '03'
  },
  {
    icon: PartyPopper,
    title: 'Disfruta la noche',
    description: 'Presenta tu código y entra directo',
    number: '04'
  }
]

export function HowItWorks () {
  return (
    <section id='how-it-works' className='py-24 px-6 relative'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4 text-balance'>Así de fácil es usar Lunna</h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto text-balance'>
            En solo 4 pasos estarás disfrutando de la mejor vida nocturna
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {steps.map((step, i) => (
            <div key={i} className='relative'>
              {/* Connecting line */}
              {i < steps.length - 1 && (
                <div className='hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-linear-to-r from-primary/50 to-transparent' />
              )}

              <div className='relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300'>
                <div className='absolute -top-4 -right-4 w-12 h-12 bg-primary rounded-xl flex items-center justify-center font-bold text-primary-foreground shadow-lg'>
                  {step.number}
                </div>

                <div className='w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6'>
                  <step.icon className='w-8 h-8 text-primary' />
                </div>

                <h3 className='text-xl font-semibold mb-3'>{step.title}</h3>
                <p className='text-muted-foreground leading-relaxed'>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
